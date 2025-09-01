import * as React from 'react';
import {useState} from 'react';
import {MediaUpload, MediaUploadCheck} from '@wordpress/block-editor';
import {Button, Popover} from '@wordpress/components';
import {registerBlockStyle} from '@wordpress/blocks';
import {__experimentalLinkControl as LinkControl} from '@wordpress/block-editor';

export const populateAttributes = (defaults, props) => {
	for (let attr in defaults)
		if (!(attr in props.attributes)) {
			props.attributes[attr] = defaults[attr];
			props.attributes.instanceId = props.clientId;
		}
};

const cutMedia = media => {
	return {
		id: media.id,
		url: media.url,
		type: media.type,
		mime: media.mime,
		alt: media.alt,
		title: media.title,
	};
};

export const URLPicker = ({
	value, settings, onClear = () => {}, onChange = () => {}}) => {
	const [isVisible, setIsVisible] = useState(false);

	const toggleVisible = () => {
		setIsVisible(!isVisible);
	};

	settings = settings || [
		{
			id: 'opensInNewTab',
			title: 'Open in new tab',
		},
		{
			id: 'noReferer',
			title: 'Set as noreferrer',
		},
		{
			id: 'noFollow',
			title: 'Set as nofollow',
		},
	];

	return (
		<>
			<Button onClick={toggleVisible} icon={'admin-links'} label={'Add link'}/>
			<Button
				icon={'editor-unlink'}
				label={'Unlink'}
				disabled={!value}
				onClick={() => {
					onClear();
					toggleVisible();
				}}
			/>
			{isVisible && (
				<Popover position='top center'>
					<LinkControl
						value={value}
						forceIsEditingLink={false}
						settings={settings}
						onChange={obj => {
							obj.target = obj.opensInNewTab ? '_blank' : '_self';
							obj.rel = '';
							obj.rel += obj.noReferer ? ' noreferrer' : '';
							obj.rel += obj.noFollow ? ' nofollow' : '';
							onChange(obj);
						}}
					/>
				</Popover>
			)}
		</>
	);
};

export const MediaPicker = ({value, allowedTypes, onClear = () => {}, onChange = () => {}}) => {
	const [currentValue, setCurrectValue] = React.useState(value);

	React.useEffect(() => {
		onChange(currentValue);
	}, [currentValue]);

	const handleChange = media => {
		let newValue = cutMedia(media);
		setCurrectValue(newValue);
	};

	return (
		<MediaUploadCheck>
			<MediaUpload
				onSelect={handleChange}
				allowedTypes={allowedTypes}
				render={({open}) => (
					<>
						{currentValue ? (
							<>
								<div>
									<Button className='editor-post-featured-image__preview' onClick={open}>
										{currentValue.type === 'video' ? (
											<video loop playsInline muted={true} autoPlay={false} controls={true}>
												<source src={currentValue.url} type={currentValue.mime}/>
											</video>
										) : (
											<img src={currentValue.url} style={{display: 'block'}}/>
										)}
									</Button>
								</div>
								<Button onClick={() => onClear()} isLink isDestructive>
									Delete image
								</Button>
							</>
						) : (
							<Button className='editor-post-featured-image__toggle' onClick={open}>
								Select image
							</Button>
						)}
					</>
				)}
			/>
		</MediaUploadCheck>
	);
};

// Register a custom style for the core/button block
registerBlockStyle('core/button', {
	name: 'yellow-fill',
	label: 'Yellow Fill',
	isDefault: false,
});

registerBlockStyle('core/button', {
	name: 'yellow-outline',
	label: 'Yellow-outline',
	isDefault: false,
});

registerBlockStyle('core/button', {
	name: 'yellow-with-arrow',
	label: 'Yellow with arrow',
	isDefault: false,
});

registerBlockStyle('core/button', {
	name: 'pulse',
	label: 'Yellow Pulse',
	isDefault: false,
});

registerBlockStyle('core/button', {
	name: 'blink',
	label: 'Yellow Blink',
	isDefault: false,
});

// Register a custom style for the core/list block
registerBlockStyle('core/list', {
	name: 'advantages-list-type',
	label: 'Advantages List Type',
	isDefault: false,
});

registerBlockStyle('core/list', {
	name: 'disadvantages-list-type',
	label: 'Disadvantages List Type',
	isDefault: false,
});

registerBlockStyle('core/list', {
	name: 'advantages-list-type-yellow',
	label: 'Advantages List Type Yellow',
	isDefault: false,
});

registerBlockStyle('core/list', {
	name: 'first-advantage-list-type',
	label: 'Only first advantages List Type',
	isDefault: false,
});

registerBlockStyle('core/list', {
	name: 'expanded-list',
	label: 'Expanded-list',
	isDefault: false,
});

registerBlockStyle('core/table', {
	name: 'advantage-table',
	label: 'Advantages Table',
	isDefault: false,
});

registerBlockStyle('core/table', {
	name: 'pricing-table',
	label: 'Pricing Table 1',
	isDefault: false,
});

registerBlockStyle('core/table', {
	name: 'pricing-table-2',
	label: 'Pricing Table type 2',
	isDefault: false,
});

registerBlockStyle('core/table', {
	name: 'pricing-table-3',
	label: 'Pricing Table type 3',
	isDefault: false,
});

registerBlockStyle('core/buttons', {
	name: 'services-buttons',
	label: 'Services Buttons',
	isDefault: false,
});

registerBlockStyle('core/buttons', {
	name: 'social-media-buttons',
	label: 'Social media Buttons',
	isDefault: false,
});

registerBlockStyle('core/columns', {
	name: 'contact-us-columns',
	label: 'Contact us columns',
	isDefault: false,
});

registerBlockStyle('core/columns', {
	name: 'with-hidden-content-columns',
	label: 'With hidden content',
	isDefault: false,
});

registerBlockStyle('core/columns', {
	name: 'without-borders',
	label: 'Without borders',
	isDefault: false,
});

registerBlockStyle('core/group', {
	name: 'text-content-group',
	label: 'Text content',
	isDefault: false,
});

registerBlockStyle('gutena/tabs', {
	name: 'desktop-visible',
	label: 'Visible on desktop',
	isDefault: false,
});


registerBlockStyle('core/gallery', {
	name: 'scrollable-logo-gallery',
	label: 'Scrollable logo gallery',
	isDefault: false,
});
