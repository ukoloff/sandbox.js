import sql from 'mssql'

export default function (url=process.env.MSSQL) {
  const dst = URL.parse(url)
  const [domain, user] = decodeURIComponent(dst.username).split(/[\/\\]/)
  return sql.connect({
    domain, user,
    password: decodeURIComponent(dst.password),
    server: dst.host,
    database: dst.pathname.replace(/^\W+/, ''),
    options: {
      trustServerCertificate: true,
    },
  })
}
