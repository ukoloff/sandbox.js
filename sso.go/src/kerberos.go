package main

import (
	"fmt"
	"log"
	"net/http"
	"os"

	"github.com/jcmturner/goidentity/v6"
	"github.com/jcmturner/gokrb5/v8/credentials"
	"github.com/jcmturner/gokrb5/v8/keytab"
	"github.com/jcmturner/gokrb5/v8/service"
	"github.com/jcmturner/gokrb5/v8/spnego"
)

const (
	port = ":80"
)

func main() {
	// Create logger
	l := log.New(os.Stderr, "GOKRB5 Service: ", log.Ldate|log.Ltime|log.Lshortfile)

	kt, err := keytab.Load("../keytabs/eka-vm-uxm00011.keytab")
	if err != nil {
		dir, err := os.Getwd()
		fmt.Println("Running in:", dir)
		panic(err)
	}
	fmt.Println(kt)

	// Create the application's specific handler
	th := http.HandlerFunc(testAppHandler)

	// Set up handler mappings wrapping in the SPNEGOKRB5Authenticate handler wrapper
	mux := http.NewServeMux()
	mux.Handle("/sso", spnego.SPNEGOKRB5Authenticate(th, kt, service.Logger(l) /*, service.SessionManager(NewSessionMgr("gokrb5"))*/))
	mux.HandleFunc("/", home)

	// Start up the web server
	log.Fatal(http.ListenAndServe(port, mux))
}

func home(w http.ResponseWriter, r *http.Request) {
	w.WriteHeader(http.StatusOK)
	fmt.Fprintf(w, `<h1>Kerberos SSO</h1>
<li><a href="/sso">Authorize</a>!
<hr>
<li><a href="https://github.com/jcmturner/gokrb5">gokrb5</a>`)
}

func testAppHandler(w http.ResponseWriter, r *http.Request) {
	w.WriteHeader(http.StatusOK)
	creds := goidentity.FromHTTPRequestContext(r)
	fmt.Fprintf(w,
		`<html>
<h1>GOKRB5 Handler</h1>
<ul>
<li>Authenticed user: %s</li>
<li>User's realm: %s</li>
<li>Authn time: %v</li>
<li>Session ID: %s</li>
</ul>
`,
		creds.UserName(),
		creds.Domain(),
		creds.AuthTime(),
		creds.SessionID(),
	)
	fmt.Fprintf(w, "<details><summary>Authz Attributes (Group Memberships)</summary><ul>")
	for _, s := range creds.AuthzAttributes() {
		fmt.Fprintf(w, "<li>%v</li>\n", s)
	}
	fmt.Fprint(w, "</ul></details>\n")

	if ADCredsJSON, ok := creds.Attributes()[credentials.AttributeKeyADCredentials]; ok {
		//ADCreds := new(credentials.ADCredentials)
		ADCreds := ADCredsJSON.(credentials.ADCredentials)

		fmt.Fprintf(w, "<details><summary>AD Attributes</summary><ul>")

		//err := json.Unmarshal(aj, ADCreds)
		//if err == nil {
		// Now access the fields of the ADCredentials struct. For example:
		fmt.Fprintf(w, "<li>EffectiveName: %v</li>\n", ADCreds.EffectiveName)
		fmt.Fprintf(w, "<li>FullName: %v</li>\n", ADCreds.FullName)
		fmt.Fprintf(w, "<li>UserID: %v</li>\n", ADCreds.UserID)
		fmt.Fprintf(w, "<li>PrimaryGroupID: %v</li>\n", ADCreds.PrimaryGroupID)
		fmt.Fprintf(w, "<li>Group SIDs: %v</li>\n", ADCreds.GroupMembershipSIDs)
		fmt.Fprintf(w, "<li>LogOnTime: %v</li>\n", ADCreds.LogOnTime)
		fmt.Fprintf(w, "<li>LogOffTime: %v</li>\n", ADCreds.LogOffTime)
		fmt.Fprintf(w, "<li>PasswordLastSet: %v</li>\n", ADCreds.PasswordLastSet)
		fmt.Fprintf(w, "<li>LogonServer: %v</li>\n", ADCreds.LogonServer)
		fmt.Fprintf(w, "<li>LogonDomainName: %v</li>\n", ADCreds.LogonDomainName)
		fmt.Fprintf(w, "<li>LogonDomainID: %v</li>\n", ADCreds.LogonDomainID)
		fmt.Fprint(w, "</ul></details>\n")
		//}
	}
}
