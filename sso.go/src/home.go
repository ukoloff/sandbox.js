package main

import (
	"fmt"
	"net/http"
)

func home(w http.ResponseWriter, r *http.Request) {
	w.WriteHeader(http.StatusOK)
	fmt.Fprintf(w, `<h1>Kerberos SSO</h1>
<li><a href="/sso">Authorize</a>!
<hr>
<li><a href="https://github.com/jcmturner/gokrb5">gokrb5</a>`)
}
