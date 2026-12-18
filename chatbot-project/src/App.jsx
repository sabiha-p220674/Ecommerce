import { useState, } from 'react'
import {ChatInput} from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'


           
        
 function App() {
                //state up
                const [chatMessages,setChatMessages]=useState([{
                    message:'Hello chatbot',
                    sender:'user'
                },
                {
                    message:'Hello! How can I help you',
                    sender:'robot',
                    id:'id1'
                },
                {
                    message:'can you get me todays date',
                    sender:'user',
                    id:'id2'
                },
                {
                    message:'Today is December 9',
                    sender:'robot',
                    id:'id3'
                }
            ]);

            //const[chatMessages,setChatMessages]=array;
            // const chatMessages=array[0];
            // const setChatMessages = array[1];
             // console.log(array[0]);
            // console.log(array[1]);
                return(
                <div className="app-container">
                   
                    <ChatMessages
                        chatMessages={chatMessages}
                    />
                     <ChatInput 
                        chatMessages={chatMessages}
                        setChatMessages={setChatMessages}
                    />
                </div>
                );
            }


export default App
