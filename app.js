const express = require("express")
const bodyParser = require("body-parser")
const mongoose = require("mongoose")
const { name } = require("ejs")
const date = require(__dirname + "/date.js")
const _ = require("lodash")




const app = express()

app.use(bodyParser.urlencoded({ extended: true }))

app.set("view engine", "ejs")

app.use(express.static("public"))

mongoose.connect("mongodb+srv://lasisiuthman009_db_user:Kabiyesi1@cluster0.uiuw3ea.mongodb.net/todolistDB",)

const itemSchema = new mongoose.Schema({
    name: String,
})

const Item = mongoose.model("Item", itemSchema)

const item1 = new Item({
    name: "Welcome TO Your ToDo List"
})

const item2 = new Item({
    name: "Keep a list of things here"
})

const item3 = new Item({
    name: "Hit the checkbox to delete an item"
})

const userItems = [item1, item2, item3]

const listSchema = {
    name: String,
    items: [itemSchema],
}

const List = mongoose.model("List", listSchema)

async function updating() {
    try {
        Item.insertMany(userItems)

    }
    catch (err) {
        console.log(err)
    }
}




app.get("/", (req, res) => {




    async function working() {
        try {
            let items = await Item.find()
            if (items.length === 0) {
                updating()
                res.redirect("/")
            } else {
                res.render("list", {
                    UserTitle: "Today",
                    newList: items,
                })
            }

        }
        catch (err) {
            console.log(err)
        }
    }



    working()





})

app.post("/", (req, res) => {

    let userinput = req.body.userInput
    let listTitle = req.body.list

    const item = new Item({
        name: userinput
    })

    if (listTitle === "Today") {
        item.save()
        res.redirect("/")
    } else {
        async function findingList() {
            try {
                let foundList = await List.findOne({ name: listTitle })
                foundList.items.push(item)
                foundList.save()
            } catch(err){
                console.log(err)
            }
            
        }
        findingList()
        res.redirect("/" + listTitle)
    }






})

app.post("/delete", (req, res) => {
    let deletedItem = req.body.userDelete
    let listName = req.body.listName
    async function deleting() {
        try {
            await
                Item.deleteOne({ _id: deletedItem })
            console.log("Successfully Deleted")
        }
        catch (err) {
            console.log(err)
        }

    }
    async function secondDel() {
        try {
            await
                List.findOneAndUpdate({ name: listName }, { $pull: { items: { _id: deletedItem } } })
        }
        catch (err) {
            console.log(err)
        }
    }
    if (listName === "Today") {
        deleting()
        res.redirect("/")
    } else {
        secondDel()
        res.redirect("/" + listName)
    }


})

app.get("/:page", (req, res) => {
    let thePage = _.capitalize(req.params.page)



    async function finding() {
        try {

            let foundItem = await List.findOne({ name: thePage })
            if (!foundItem) {
                const list = new List({
                    name: thePage,
                    items: userItems,
                })
                list.save()
                console.log("Successfully saved!!")
                res.redirect("/" + thePage)
            } else {
                res.render("list", {
                    UserTitle: thePage,
                    newList: foundItem.items,
                })
            }

        }
        catch (err) {

        }
    }

    finding()

})

app.post("work", (req, res) => {
    let userinput = req.body.userInput
    workItems.push(userinput)

    res.redirect("/work")
})

app.get("/about", (req, res) => {
    res.render("about")
})








app.listen(3000, () => {
    console.log("server is working")
})