package main

import (
	"fmt"
	"log"
	"net/http"
	"os"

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

	ktab := os.Getenv("KEYTAB")
	if ktab == "" {
		ktab = "../keytabs/eka-vm-uxm00011.keytab"
	}

	kt, err := keytab.Load(ktab)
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
