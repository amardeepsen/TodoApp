import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

const dummyData = [
    { id: 1, title: "watch one movie" },
    { id: 2, title: "watch five movies" },
    { id: 3, title: "watch ten movies" },
]

const HomeScreen = () => {
    const [todos, setTodos] = useState("")
    const [todoList, setTodoList] = useState([])
    const [editTodo, setEditTodo] = useState("")
    const renderTodos = ({ item }: any) => {
        const deleteTodo = (id: any) => {
            const deleteItem = todoList.filter((todo: any) => todo.id !== id)
            setTodoList(deleteItem)
        }
        const handleEditTodo = (todo:any) => {
            setEditTodo(todo)
            setTodos(todo.title)
        }
        
       
        return (
            <View style={{
                borderColor: '#FFFFFF', borderRadius: 5, backgroundColor: '#000', width: 370, padding: 18, marginVertical: 10, flexDirection: 'row', justifyContent: 'space-between',
                elevation: 5
            }}
            >
                <Text style={{ color: '#ffffff', fontSize: 15, fontWeight: '900' }}>{item.title}</Text>
                <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity style={{ marginHorizontal: 15 }} onPress={() => handleEditTodo(item)}>
                        <Text style={{ fontSize: 15, color: '#ffffff', fontWeight: '700' }}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{}} onPress={() => deleteTodo(item.id)}>
                        <Text style={{ fontSize: 15, color: '#ffffff', fontWeight: '700' }}>Delete</Text>
                    </TouchableOpacity>
                </View>
                   
            </View>
        )
    }
    const addTodo = () => {
        if (todos.trim() === '') {
            Alert.alert('Validation', 'Please enter a todo!');
            return;
        }

        setTodoList([...todoList, { id: Date.now().toString(), title: todos }]);
        setTodos('');
    };

    // handle update todo
    const handleUpdateTodo = () => {
    const updateTodo = todoList.map((item) => {
        if(item.id === editTodo.id){
            return {...item,title:todos}
        }
        return item
    })
    setTodoList(updateTodo)
    setEditTodo(null)
    setTodos("")
    }

    const handleClear = () => {
            setTodoList([])
        }

    return (
        <View style={{ alignItems: 'center', }}>
            <Text style={{ color: '#ffffff', padding: 35, fontSize: 30, fontWeight: '700' }}>Todo App</Text>
            <TextInput value={todos} onChangeText={(userText) => setTodos(userText)} placeholder='Add Todo...' placeholderTextColor={'#FFFFFF'} style={styles.input} />
           {
            editTodo ? 
             <TouchableOpacity style={styles.btnContainer} onPress={() => handleUpdateTodo()}>
                <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>
            :
             <TouchableOpacity style={styles.btnContainer} onPress={addTodo}>
                <Text style={styles.btnText}>Add Todo</Text>
            </TouchableOpacity>
           }

            {/* // render dummyData Item  */}
            <FlatList data={todoList} keyExtractor={(item) => item.id.toString()} renderItem={renderTodos} />

                 <TouchableOpacity onPress={()=>handleClear()}>
                        <Text style={{textDecorationLine:'underline',color:'#fff'}}>clear</Text>
                    </TouchableOpacity>
        </View>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
    input: {
        borderWidth: 0.5,
        borderColor: '#FFFFFF',
        borderRadius: 5,
        width: "90%",
        paddingHorizontal: 15,
        color: '#FFFFFF'
    },
    btnContainer: {
        // borderWidth:0.5,
        borderRadius: 5,
        width: "90%",
        padding: 10,
        marginVertical: 20,
        backgroundColor: '#e2b4b4ff'
    },
    btnText: {
        textAlign: 'center',
        fontSize: 15,
        color: '#3b2c2cff',
        fontWeight: '900'
    }
})