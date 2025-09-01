import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks, InspectorControls} from '@wordpress/block-editor';
import {PanelBody, ToggleControl} from '@wordpress/components';

import {populateAttributes} from '../../utils';
import './index.scss';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './item';

export const BLOCK_NAME = 'kd/services-items';

const config = {
    title: 'Services Items',
    icon: 'block-default',
    category: 'layout',
    keywords: ['review'],
    supports: {},
    attributes: {
        instanceId: {type: 'string'},
        isFourColumn: {type: 'boolean', default: false}
    },
    edit: (props) => {
        populateAttributes({}, props);
        const {setAttributes, attributes} = props;
        const {isFourColumn} = attributes;
        const toggleFourColumns = () => {
            setAttributes({isFourColumn: !isFourColumn});
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title="Additional Settings" initialOpen={true}>
                        <ToggleControl
                            label="4 Columns Block"
                            checked={isFourColumn}
                            onChange={toggleFourColumns}
                            help={isFourColumn ? 'Uses a 4-column layout.' : 'Switch to a 4-column layout.'}
                        />
                    </PanelBody>
                </InspectorControls>
                <InnerBlocks
                    allowedBlocks={[CHILDREN_BLOCK_NAME]}
                    template={[[CHILDREN_BLOCK_NAME, {}]]}
                />
            </>
        );
    },
    save(props) {
        const blockClass = props.attributes.isFourColumn ? 'services-block services-block-four-columns'
            : 'services-block';
        return <div className={blockClass}>
            <div className="services-block-wrapper">
                <InnerBlocks.Content />
            </div>
        </div>
    }
};

registerBlockType(BLOCK_NAME, config);
