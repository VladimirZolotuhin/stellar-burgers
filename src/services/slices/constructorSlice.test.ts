import reducer, {
  addIngredient,
  moveIngredientDown,
  moveIngredientUp,
  removeIngredient
} from './constructorSlice';
import { TIngredient } from '@utils-types';

const bun: TIngredient = {
  _id: 'bun-1',
  name: 'Булка',
  type: 'bun',
  proteins: 1,
  fat: 1,
  carbohydrates: 1,
  calories: 1,
  price: 10,
  image: 'bun.png',
  image_large: 'bun-large.png',
  image_mobile: 'bun-mobile.png'
};

const mainOne: TIngredient = {
  _id: 'main-1',
  name: 'Начинка 1',
  type: 'main',
  proteins: 1,
  fat: 1,
  carbohydrates: 1,
  calories: 1,
  price: 20,
  image: 'main-1.png',
  image_large: 'main-1-large.png',
  image_mobile: 'main-1-mobile.png'
};

const mainTwo: TIngredient = {
  _id: 'main-2',
  name: 'Начинка 2',
  type: 'main',
  proteins: 1,
  fat: 1,
  carbohydrates: 1,
  calories: 1,
  price: 30,
  image: 'main-2.png',
  image_large: 'main-2-large.png',
  image_mobile: 'main-2-mobile.png'
};

describe('burgerConstructor reducer', () => {
  it('добавляет булку и начинку', () => {
    let state = reducer(undefined, addIngredient(bun));
    state = reducer(state, addIngredient(mainOne));

    expect(state.bun?._id).toBe('bun-1');
    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0]._id).toBe('main-1');
    expect(state.ingredients[0].id).toBeDefined();
  });

  it('удаляет ингредиент из начинки', () => {
    let state = reducer(undefined, addIngredient(mainOne));
    state = reducer(state, addIngredient(mainTwo));

    const ingredientToRemove = state.ingredients[0];
    const nextState = reducer(state, removeIngredient(ingredientToRemove.id));

    expect(nextState.ingredients).toHaveLength(1);
    expect(nextState.ingredients[0]._id).toBe('main-2');
  });

  it('меняет порядок ингредиентов в начинке', () => {
    let state = reducer(undefined, addIngredient(mainOne));
    state = reducer(state, addIngredient(mainTwo));

    const movedUpState = reducer(state, moveIngredientUp(1));
    expect(movedUpState.ingredients[0]._id).toBe('main-2');
    expect(movedUpState.ingredients[1]._id).toBe('main-1');

    const movedDownState = reducer(movedUpState, moveIngredientDown(0));
    expect(movedDownState.ingredients[0]._id).toBe('main-1');
    expect(movedDownState.ingredients[1]._id).toBe('main-2');
  });
});
