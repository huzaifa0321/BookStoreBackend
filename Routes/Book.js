//Add Book BY Admin//
import User from '../Models/user.js';
import Books from '../Models/Book.js'
const Addbook = async(req,res)=>{

    try{
        const {id}=req.headers;
        const  checkuser = await  User.findById(id);
        if(checkuser.role=='admin'){
            const {url, title, author, price, des,language} = req.body;
            const book = new Books({
                url,title,author,price,des,language
            })
            await book.save();
            res.status(201).json({ message: "Book saved successfully", book })
    
        }
        else{
            return res.status(403).json({message:"You are not authorized to add book! Only admins can add books"})
        }
    }
    catch(error){
        res.status(400).json({message:error.message})
    }

}

const updatebook = async(req,res)=>{

    try{
        const {bookid}=req.headers;
        const {url, title, author, price, des,language} = req.body;
        await  Books.findByIdAndUpdate(bookid,{
            url : url ,title : title,author: author,price:price,des:des,language:language
        });
        res.status(201).json({ message: "Book updated  successfully" })

    }
    catch(error){
        res.status(400).json({message:error.message})
    }

}

const deletbook = async(req,res)=>{

    try{
        const {bookid}=req.headers;
        await  Books.findByIdAndDelete(bookid);
        res.status(201).json({ message: "Book delet  successfully" })

    }
    catch(error){
        res.status(400).json({message:error.message})
    }

}


const getbooks = async(req,res)=>{

    try{
          const Allbooks =  await  Books.find().sort({createdAt: -1})
        res.status(201).json({ data : Allbooks })

    }
    catch(error){
        res.status(400).json({message:error.message})
    }

}

const getrecentbooks = async(req,res)=>{

    try{
        const recentbooks =  await  Books.find().sort({createdAt: -1}).limit(4);
        // console.log(Allbooks)
        res.status(201).json({ recentbooks })

    }
    catch(error){
        res.status(400).json({message:error.message})
    }

}

const getbookbyid = async(req,res)=>{

    try{
          const {id} = req.params;
          const getbook =  await  Books.findById(id)
        res.status(201).json({ data : getbook , message : 'Book Find Sucessfully' })

    }
    catch(error){
        res.status(400).json({message:error.message})
    }

}


export {updatebook,Addbook,deletbook,getbooks,getrecentbooks,getbookbyid};