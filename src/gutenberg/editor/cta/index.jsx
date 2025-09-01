import * as React from 'react';
import {getBlockDefaultClassName, registerBlockType} from '@wordpress/blocks';
import {InnerBlocks, InspectorControls, MediaUpload, MediaUploadCheck, RichText} from '@wordpress/block-editor';
import {Button, PanelBody} from '@wordpress/components';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'klik/cta-block'

const config = {
    title: 'CTA block',
    icon: 'clipboard',
    category: 'design',
    keywords: ['cta'],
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
        title: {type: 'string'},
        description: {type: 'string'},
        backgroundUrl: {type: 'string'},
        backgroundId: {type: 'number'},
    },
    edit(props) {
        populateAttributes({}, props);
        const {setAttributes, attributes} = props;
        const {title, description, backgroundUrl, backgroundId} = attributes;

        const onSelectBackground= (media) => {
            setAttributes({
                backgroundUrl: media.url,
                backgroundId: media.id
            });
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title='Settings'>
                        {backgroundUrl && <img src={backgroundUrl} alt='Change background' />}
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={onSelectBackground}
                                allowedTypes={['background']}
                                value={backgroundId}
                                render={({open}) => (
                                    <Button isPrimary onClick={open}>
                                        {backgroundUrl ? 'Change background' : 'Upload background' }
                                    </Button>
                                )}
                            />
                        </MediaUploadCheck>
                    </PanelBody>
                </InspectorControls>
                <div style={{backgroundImage: backgroundUrl ? `url(${backgroundUrl})` : 'none',
                    backgroundSize: 'cover', backgroundPosition: 'center', color: '#fff', padding: '15px'}}>
                    <div>
                        <RichText
                            tagName='h3'
                            key='title'
                            value={title}
                            placeholder='Title'
                            onChange={(value) => setAttributes({title: value})}
                        />
                        <RichText
                            tagName='p'
                            key='description'
                            value={description}
                            placeholder='Description'
                            onChange={(value) => setAttributes({description: value})}
                        />
                    </div>
                    <InnerBlocks template={['core/button', {}]} />
                </div>
            </>
        )
    },
    save(props) {
        const defaultClassName = getBlockDefaultClassName(BLOCK_NAME);
        const {className, title, description} = props.attributes;

        return (
            <div className={`${defaultClassName} ${className} section-support`}>
                <div className="section-wrapper-1127">
                    <div>
                        <p className="p-h">{title}</p>
                        <span>{description}</span>
                    </div>
                    <InnerBlocks.Content />
                </div>
            </div>
        );
    }
}

registerBlockType(BLOCK_NAME, config);
