import { Provider } from "react-redux";
import Todos from "./assets/Todos";
import { store } from "./redux/App/store";
function App() {
  return (
    <div>
      <Provider store={store}>
        <Todos />
      </Provider>
    </div>
  );
}

export default App;
