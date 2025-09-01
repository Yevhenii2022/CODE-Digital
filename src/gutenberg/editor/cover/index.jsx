import * as React from 'react';
import {useEffect, useState} from 'react';
import {addFilter} from '@wordpress/hooks';
import {ToggleControl, PanelBody} from '@wordpress/components';
import {InspectorControls} from '@wordpress/block-editor';

addFilter('editor.BlockEdit', 'custom/cover', (BlockEdit) => {
    const CustomCoverBlockEdit = (props) => {
        if (props.name === 'core/cover') {
            const {attributes, setAttributes} = props;
            const {isFirstScreen, centerContentVertically} = attributes;
            const [className, setClassName] = useState('');
            useEffect(() => {
                let newClassName = props.attributes.className;
                if (isFirstScreen) {
                    newClassName += ' page-first-screen-section page-first-screen-section-h-c';
                }
                if (centerContentVertically) {
                    newClassName += ' center-content-vertically';
                }
                if(newClassName) {
                    setClassName(newClassName.trim());
                }
            }, [isFirstScreen, centerContentVertically]);

            useEffect(() => {
                setAttributes({className});
            }, [className]);

            return (
                <>
                    <BlockEdit {...props} />
                    <InspectorControls>
                        <PanelBody>
                            <ToggleControl
                                label="Is first screen?"
                                checked={isFirstScreen}
                                onChange={(newValue) => {
                                    setAttributes({isFirstScreen: newValue});
                                }}
                            />
                            <ToggleControl
                                label="Center content vertically?"
                                checked={centerContentVertically}
                                onChange={(newValue) => {
                                    setAttributes({centerContentVertically: newValue});
                                }}
                            />
                        </PanelBody>
                    </InspectorControls>
                </>
            );
        }

        return <BlockEdit {...props} />;
    };

    CustomCoverBlockEdit.displayName = 'CustomCoverBlockEdit';
    return CustomCoverBlockEdit;
});

addFilter('blocks.registerBlockType', 'custom/cover', (settings) => {
    if (settings.name === 'core/cover') {
        settings.attributes = {
            ...settings.attributes,
            isFirstScreen: {
                type: 'boolean',
                default: false,
            },
            centerContentVertically: {
                type: 'boolean',
                default: false,
            },
        };
    }
    return settings;
});
