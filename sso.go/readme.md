# SSO

Web-server with Kerberos auth

https://github.com/jcmturner/gokrb5/

## Create KeyTab
```powershell
$c = 'eka-vm-uxm911'
Remove-ADComputer $c
New-ADComputer $c -PasswordNeverExpires $true
ktpass +answer -princ "HTTP/eka-vm-uxm00011.snr.tmk.group@SNR.TMK.GROUP" -ptype KRB5_NT_SRV_HST -crypto ALL -mapuser "SNR\$c`$" -pass +rndpass -out "eka-vm-uxm00011.keytab"
Get-ADComputer $c | Move-ADObject -TargetPath 'OU=test,OU=АО \"УЗХМ\",OU=PC-NB,OU=Computer Accounts,OU=SinaraGroup,DC=snr,DC=tmk,DC=group'
Get-ADComputer $c -Properties servicePrincipalName,userPrincipalName,msDS-KeyVersionNumber
```

## Develop in VSCode
Command
`Dev Containers: Open Folder in Container...`

To copy keytab(s):
```powershell
mise run create
```

### Create Keytab
For `SPN` use DNS `A` record.
Add as many `CNAME` as needed.

```powershell
$c = 'eka-vm-uxm-d02'
Remove-ADComputer $c -Confirm:$false
New-ADComputer $c -PasswordNeverExpires $true
ktpass +answer -princ HTTP/dckr02.ekb.ru@SNR.TMK.GROUP -ptype KRB5_NT_SRV_HST -crypto ALL -mapuser "SNR\$c`$" -pass +rndpass -out c:\temp\dckr02.keytab
Get-ADComputer $c | Move-ADObject -TargetPath 'OU=test,OU=АО \"УЗХМ\",OU=PC-NB,OU=Computer Accounts,OU=SinaraGroup,DC=snr,DC=tmk,DC=group'
Get-ADComputer $c -Properties servicePrincipalName,userPrincipalName,msDS-KeyVersionNumber
```

SPN records seem to take
**minutes**
to propagate,
wait before testing!
