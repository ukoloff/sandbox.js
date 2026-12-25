#
# Создание Keytab c несколькими SPN
#
$computer = 'eka-ws-uxm00866'
$SPNs = @(
  "eka-ws-uxm00866"
  "eka-ws-uxm00866.snr.tmk.group"
  "sso.ekb.ru"
)

Add-Type -AssemblyName System.Web
$Pass = [System.Web.Security.Membership]::GeneratePassword(33, 3)

Remove-ADComputer $computer -Confirm:$false
New-ADComputer $computer -PasswordNeverExpires $true -AccountPassword (ConvertTo-SecureString -Force -AsPlainText $Pass)

$kvno = (Get-ADComputer $computer -Properties msDS-KeyVersionNumber).'msDS-KeyVersionNumber'

$keytab = ''
foreach ($spn in $SPNs) {
  $out = New-TemporaryFile
  $src = @(  )
  if ($keytab) {
    $src = @('/in', $keytab)
  }
  ktpass +answer -princ "HTTP/$spn@SNR.TMK.GROUP" -setupn -ptype KRB5_NT_SRV_HST -crypto ALL -mapuser "SNR\$computer`$" -pass $Pass /kvno $kvno -setpass @src -out $out
  if ($keytab) {
    Remove-Item $keytab -Force
  }
  $keytab = $out
}
Move-Item $keytab ".\$computer`.keytab" -Force

Get-ADComputer $computer |
Move-ADObject -TargetPath 'OU=test,OU=АО \"УЗХМ\",OU=PC-NB,OU=Computer Accounts,OU=SinaraGroup,DC=snr,DC=tmk,DC=group'
