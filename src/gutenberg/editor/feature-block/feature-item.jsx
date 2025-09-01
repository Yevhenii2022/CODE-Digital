import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'klik/feature-item'

const config = {
    title: 'Feature Item',
    icon: 'book-alt',
    category: 'layout',
    parent: ['klik/feature-items'],
    keywords: ['feature'],
    supports: {},
    attributes: {
        instanceId: {type: 'string'},
        icon: {type: 'string'}
    },
    edit(props) {
        populateAttributes({}, props);

        const divStyle = {
            padding: '15px',
            border: '1px solid #0081c9',
            margin: '10px 0'
        };

        const template = [
            ['core/image', {}],
            ['core/paragraph', {placeholder: 'Enter heading...', className: 'h4'}],
            ['core/paragraph', {placeholder: 'Enter text...'}]
        ];

        return (
            <div style={divStyle}>
                <InnerBlocks
                    template={template}
                    templateLock="all"
                />
            </div>
        );
    },
    save() {
        return <div className={'feature-item'}>
            <InnerBlocks.Content />
        </div>
    }
}

registerBlockType(BLOCK_NAME, config);
