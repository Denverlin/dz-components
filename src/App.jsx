import Button from "./components/Button.jsx";
import Paragraph from "./components/Paragraph.jsx";
import Title from "./components/Title.jsx";

function App() {


    return (
        <>
            <link rel="preconnect" href="https://fonts.googleapis.com"/>
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin/>
            <link
                href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
                rel="stylesheet"/>
            <Title text={'Поиск'}/>
            <Paragraph text={'Введите название фильма, сериала или мультфильма для поиска и добавления в избранное.'}/>
            <Button text={'Искать'}/>
        </>
    )
}

export default App
