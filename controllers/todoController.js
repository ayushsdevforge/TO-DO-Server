const Todo = require('../models/todoModel');    
exports.createTodo = async (req, res) => {
    try {
        const todo = await Todo.create(req.body);
        res.status(201).json({success: true, data: todo});

    }  catch (error) {
        res.status(404).json({success:false, error:error.message});
    }
};

exports.getTodos = async (req, res) => { 
    try{ const todos = await Todo.find();
        //const todos = await Todo.find().sort({ createdAt: -1 }); {Alternative to display newest toDo First}
          res.status(202).json({success:true, data: todos})
    } catch(error)  {res.status(500).json({success: false, error: error.message})}        
    
};


exports.getTodo = async (req, res) => {
    try {

        const {id} = req.params
        const todo = await Todo.findById(id);
        // const todo = await Todo.findById({req.params.id});
        if(!todo){
            return res.status(404).json({success:false, error: "Todo not found"});
        }
        res.status(200).json({success:true, data: todo});
    } catch (error) {
        res.status(500).json({success:false, error:error.message})
    }
}

exports.updateTodo = async (req, res) => {
    try{
        
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
        new : true, 
        runValidators: true
    });
    if(!todo){
        return res.status(404).json({success:false, error: "TODO not Found"});
    }
    res.status(200).json({success:true, data: todo});
} catch (error) {
    res.status(500).json({success:false, error:error.message})
}
};

exports.deleteTodo = async (req, res) => {
    try{     
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if(!todo){
        return res.status(404).json({success:false, error: "Todo not found"});
    }
    res.status(200).json({success:true, data: todo});
        } catch (error) {
    res.status(500).json({success:false, error:error.message})
}
};