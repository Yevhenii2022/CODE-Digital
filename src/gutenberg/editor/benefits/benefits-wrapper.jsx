import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';
import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './benefit-item';

export const BLOCK_NAME = 'klik/benefits';

import './index.scss';

const config = {
    title: 'Benefits section',
    icon: 'post-status',
    category: 'design',
    keywords: ['benefit'],
    supports: {
        customClassName: true,
        className: true,
        align: true,
        html: true,
        anchor: true,
        reusable: true,
    },
    attributes: {
        instanceId: {type: 'string'},
        bgImage: {type: 'object'},
    },
    edit(props) {
        populateAttributes({}, props);

        return (
            <InnerBlocks
                allowedBlocks={[CHILDREN_BLOCK_NAME]}
                template={[
                    [CHILDREN_BLOCK_NAME, {}],
                ]}
            />
        );
    },
    save() {
        return (
            <div className='benefits-wrapper'>
                <InnerBlocks.Content />
            </div>
        );
    }
};

registerBlockType(BLOCK_NAME, config);
