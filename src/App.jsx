import Button from "./components/Button.jsx";
import Paragraph from "./components/Paragraph.jsx";
import Title from "./components/Title.jsx";
import Search from "./components/Search.jsx";
import Header from "./components/Header.jsx";
import List from "./components/List.jsx";
import AddForm from "./components/AddForm.jsx";
import {useState} from "react";


function App() {
    function clickButton(e) {
        console.log(e.target)
    }

    const [data, setData] = useState([
        {
            id: 1,
            title: "Black Widow",
            img: "./src/assets/posters/Card Image.png"
        },
        {
            id: 2,
            title: "Shang Chi",
            img: "./src/assets/posters/Card Image (1).png"
        }, {
            id: 3,
            title: "Loki",
            img: "./src/assets/posters/Card Image (2).png"
        }, {
            id: 4,
            title: "How I Met Your Mother",
            img: "./src/assets/posters/Card Image (3).png"
        }
    ])


    return (
        <>
            <Header/>
            <Title text={'Поиск'}/>
            <Paragraph text={'Введите название фильма, сериала или мультфильма для поиска и добавления в избранное.'}/>
            < Search addClass={'search'} placeholder={'Введите название'}/>
            <Button text={'Найти'} onclick={clickButton}/>
            <List data={data}/>
            <AddForm data={data} setData={setData}/>
        </>
    )
}

export default App
