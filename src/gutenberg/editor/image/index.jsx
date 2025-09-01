import * as React from 'react';
import {addFilter} from '@wordpress/hooks';
import {ToggleControl, PanelBody} from '@wordpress/components';
import {createElement} from '@wordpress/element';
import {InspectorControls} from '@wordpress/block-editor';

addFilter('editor.BlockEdit', 'custom/image-with-sticky', (BlockEdit) => {
    const CustomButtonBlockEdit = (props) => {
        if (props.name === 'core/image') {
            return (
                <>
                    <BlockEdit {...props} />
                    <InspectorControls>
                        <PanelBody>
                            <ToggleControl
                                label="Is Image Sticky?"
                                checked={props.attributes.isSticky}
                                onChange={(newValue) => {
                                    props.setAttributes({
                                        isSticky: newValue,
                                        className: newValue ? 'ks-sticky-image' : ''
                                    });
                                }}
                            />
                        </PanelBody>
                    </InspectorControls>
                </>
            );
        }

        return createElement(BlockEdit, props);
    };

    CustomButtonBlockEdit.displayName = 'CustomButtonBlockEdit';
    return CustomButtonBlockEdit;
});

addFilter('blocks.registerBlockType', 'custom/add-sticky-attribute', (settings) => {
    if (settings.name === 'core/image') {
        settings.attributes = {
            ...settings.attributes,
            isSticky: {
                type: 'boolean',
                default: false,
            }
        };
    }
    return settings;
});
