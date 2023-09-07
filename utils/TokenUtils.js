function sameUser(token1, token2) {
  if( token1 == undefined || token2 == undefined) {
    return token1 == token2;
  }
  return token1.substr(0, token1.indexOf(',')) 
    == token2.substr(0, token2.indexOf(','))
}

module.exports = {sameUser}