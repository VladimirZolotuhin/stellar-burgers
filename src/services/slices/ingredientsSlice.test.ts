import reducer, { fetchIngredients } from './ingredientsSlice';
import { TIngredient } from '@utils-types';

const ingredients: TIngredient[] = [
  {
    _id: 'bun-1',
    name: 'Краторная булка N-200i',
    type: 'bun',
    proteins: 1,
    fat: 1,
    carbohydrates: 1,
    calories: 1,
    price: 100,
    image: 'bun.png',
    image_large: 'bun-large.png',
    image_mobile: 'bun-mobile.png'
  }
];

describe('ingredients async reducers', () => {
  it('ставит isLoading=true на pending', () => {
    const state = reducer(
      undefined,
      fetchIngredients.pending('request-id', undefined)
    );

    expect(state.isLoading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('записывает данные и снимает загрузку на fulfilled', () => {
    const state = reducer(
      undefined,
      fetchIngredients.fulfilled(ingredients, 'request-id', undefined)
    );

    expect(state.items).toEqual(ingredients);
    expect(state.isLoading).toBe(false);
  });

  it('записывает ошибку и снимает загрузку на rejected', () => {
    const error = new Error('Ошибка загрузки');
    const state = reducer(
      undefined,
      fetchIngredients.rejected(error, 'request-id', undefined)
    );

    expect(state.error).toBe('Ошибка загрузки');
    expect(state.isLoading).toBe(false);
  });
});
