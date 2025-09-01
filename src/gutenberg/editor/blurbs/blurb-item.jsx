import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {Button, PanelBody, TextControl, Toolbar} from '@wordpress/components';
import {BlockControls, InspectorControls, MediaUpload, MediaUploadCheck, RichText} from '@wordpress/block-editor';

import {populateAttributes, URLPicker} from '../../utils';

export const BLOCK_NAME = 'klik/blurb-item'

const config = {
    title: 'Block',
    icon: 'book-alt',
    category: 'sections',
    parent: ['klik/blurbs'],
    keywords: ['block'],
    supports: {
        customClassName: false,
        className: false,
        align: false,
        html: false,
        anchor: false,
        reusable: true,
    },
    attributes: {
        instanceId: {type: 'string'},
        imageUrl: {type: 'string'},
        imageId: {type: 'number'},
        title: {type: 'string'},
        description: {type: 'string'},
        buttonUrl: {
            type: 'string',
            default: '/about-klik-solutions/'
        },
        buttonLabel: {
            type: 'string',
            default: 'About us'
        },
        link: {type: 'string'},
    },
    edit(props) {
        populateAttributes({}, props);
        const {setAttributes, attributes} = props;
        const {imageUrl, imageId, title, description, buttonUrl, buttonLabel, link} = attributes;

        const onSelectImage = (media) => {
            setAttributes({
                imageUrl: media.url,
                imageId: media.id
            });
        };
        return (
            <>
                <InspectorControls>
                    <PanelBody title='Settings'>
                        {imageUrl && <img src={imageUrl} alt='Change image' />}
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={onSelectImage}
                                allowedTypes={['image']}
                                value={imageId}
                                render={({open}) => (
                                    <Button isPrimary onClick={open}>
                                        {imageUrl ? 'Change image' : 'Upload Image' }
                                    </Button>
                                )}
                            />
                        </MediaUploadCheck>
                        <TextControl
                            label='Button URL'
                            value={buttonUrl}
                            onChange={(value) => setAttributes({buttonUrl: value})}
                        />
                        <TextControl
                            label='Button Label'
                            value={buttonLabel}
                            onChange={(value) => setAttributes({buttonLabel: value})}
                            placeholder='About us'
                        />
                    </PanelBody>
                </InspectorControls>
                <BlockControls>
                    <Toolbar>
                        <URLPicker
                            value={link}
                            onChange={(newLink) => {
                                setAttributes({link: newLink})
                            }}
                            onClear={() => setAttributes({link: undefined})}
                        />
                    </Toolbar>
                </BlockControls>
                <div style={{backgroundImage: imageUrl ? `url(${imageUrl})` : 'none',
                    backgroundSize: 'cover', backgroundPosition: 'center'}}>
                    <div className="content">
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
                </div>
            </>
        )
    },
    save(props) {
        const {imageId, imageUrl, title, description, buttonUrl, buttonLabel, link} = props.attributes;
        return (
            <div className={'blurb overlay-design'}>
                {link ? (
                    <a href={link.url} target={'_blank'} rel="noreferrer">
                        <div className='image'>
                            <img src={imageUrl} alt={title || imageId} />
                        </div>
                        <div className='content'>
                            <h2>{title}</h2>
                            <div className={'content-desc'}>{description}</div>
                        </div>
                    </a>
                ) : (
                    <>
                        <div className='image'>
                            <img src={imageUrl} alt={title || imageId} />
                        </div>
                        <div className='content'>
                            <h2>{title}</h2>
                            <div className={'content-desc'}>{description}</div>
                            {buttonUrl && buttonLabel && (
                                <a href={buttonUrl} className='content-btn'>
                                    {buttonLabel}
                                </a>
                            )}
                        </div>
                    </>
                )}
            </div>
        );
    }
}

registerBlockType(BLOCK_NAME, config);
