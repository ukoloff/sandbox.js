# SSO

Web-server with Kerberos auth

https://github.com/jcmturner/gokrb5/

## Create KeyTab
```powershell
$c = 'eka-vm-uxm911'
Remove-ADComputer $c
New-ADComputer $c -PasswordNeverExpires $true
ktpass +answer -princ "HTTP/$c.ekb.ru@SNR.TMK.GROUP" -ptype KRB5_NT_SRV_HST -crypto ALL -mapuser "SNR\$c`$" -pass +rndpass -out "$c.keytab"
Get-ADComputer $c | Move-ADObject -TargetPath 'OU=test,OU=АО \"УЗХМ\",OU=PC-NB,OU=Computer Accounts,OU=SinaraGroup,DC=snr,DC=tmk,DC=group'
Get-ADComputer $c -Properties servicePrincipalName,userPrincipalName,msDS-KeyVersionNumber
```
