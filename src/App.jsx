import Button from "./components/Button.jsx";
import Paragraph from "./components/Paragraph.jsx";
import Title from "./components/Title.jsx";
import Search from "./components/Search.jsx";
import Header from "./components/Header.jsx";

function App() {
    function clickButton(e) {
        console.log(e.target)
    }

    return (
        <>
            <Header/>
            <Title text={'Поиск'}/>
            <Paragraph text={'Введите название фильма, сериала или мультфильма для поиска и добавления в избранное.'}/>


            < Search addClass={'search'} placeholder={'Введите название'}/>
            <Button text={'Искать'} onclick={clickButton}/>
          </>
    )
}

export default App
