package main

import (
	"fmt"

	"github.com/jcmturner/gokrb5/v8/keytab"
)

func main() {
	kt, err := keytab.Load("./keytabs/eka-vm-uxm911.keytab")
	if err != nil {
		panic("Oops!")
	}
	fmt.Println(kt)
}
