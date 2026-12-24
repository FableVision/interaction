import { Disposable, DisposableGroup } from '@fablevision/utils';
import { Container } from 'pixi.js';
import { InteractionManager, complex, Keyboard, KEYBOARD_ONLY_NO_INTERACT } from '../dist';
import {Test, TestUI, WIDTH} from './shared';

const cleanup = new DisposableGroup();
const elementTest: Test = {
    name: 'Semantic HTML Elements',
    desc: 'Uses HTML elements that a screenreader may prefer to see, instead of just divs added to the tab order.',
    setup(stage: Container)
    {
        const items = [
            new TestUI('Button', 0xffffff, {htmlTag: 'button', htmlClass: 'hidden'}),
            new TestUI('Link', 0xffffff, { htmlTag: 'a', htmlClass: 'hidden' }),
            new TestUI('Submit Input', 0xffffff, { htmlTag: 'input', htmlClass: 'hidden' }),
            new TestUI('Header', 0xffffff, { htmlTag: 'h1', htmlClass: 'hidden', keyboardOnly: KEYBOARD_ONLY_NO_INTERACT }),
        ];
        items[0].interact.htmlElement.innerText = 'Example Button';
        items[1].interact.htmlElement.innerText = 'This is some link text';
        (items[2].interact.htmlElement as HTMLInputElement).type = 'submit';
        items[3].interact.htmlElement.innerText = 'This is a title that will only be picked up by screenreaders';
        const left = (WIDTH - (200 * 3)) / 2;
        for (let i = 0; i < items.length; ++i)
        {
            items[i].x = left + i * 200;
            items[i].y = 300;
            stage.addChild(items[i]);
            items[i].interact.onActivate.add(() => console.log('Activated item ' + i));
        }

        InteractionManager.instance.activateContext({items: items.map(i => i.interact), name: 'base'});
        cleanup.add(new Disposable(() => {
            stage.removeChild(...items);
        }), ...items);
    },
    teardown()
    {
        cleanup.dispose();
    },
};

export default elementTest;