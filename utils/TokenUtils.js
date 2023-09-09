function sameUser(token1, token2) {
  try {
    if (token1 == undefined || token2 == undefined) {
      return false;
    }
    return token1.substr(0, token1.indexOf(',')) ==
      token2.substr(0, token2.indexOf(','))
  } catch (error) {
    return false
  }
}

module.exports = {sameUser}