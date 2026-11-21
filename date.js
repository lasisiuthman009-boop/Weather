exports.getDate = function () {

    let todaysDate = new Date()
    let options = {
        weekday: "long",
        day: "numeric",
        month: "long",
    }
    let userDate = todaysDate.toLocaleDateString("en-US", options)

    return userDate
}


module.exports.getDay = function () {

    let todaysDate = new Date()
    let options = {
        weekday: "long",
    }
    let userDate = todaysDate.toLocaleDateString("en-US", options)

    return userDate
}



