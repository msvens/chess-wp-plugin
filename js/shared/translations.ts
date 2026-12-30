import type { Language } from './types';
import { __ } from '@wordpress/i18n';

export interface Translations {
	training: {
		title: string;
		subtitle: string;
		participants: string;
		participantCount: string;
		sessions: string;
		standings: string;
		attendance: string;
		pairings: string;
		round: string;
		result: string;
		present: string;
		absent: string;
		points: string;
		played: string;
		wins: string;
		draws: string;
		losses: string;
		rating: string;
		classical: string;
		rapid: string;
		blitz: string;
		bye: string;
		postponed: string;
		adjudicated: string;
		semester: string;
		audience: string;
		audiences: {
			junior: string;
			mixed: string;
		};
		startSession: string;
		saveAttendance: string;
		saveResults: string;
		addParticipant: string;
		removeParticipant: string;
		noGroups: string;
		pastGroups: string;
		statusHidden: string;
		copyGroup: string;
		copyParticipants: string;
		copySuffix: string;
		tournament: string;
		active: string;
		inactive: string;
		notes: string;
		saveNotes: string;
		rank: string;
		name: string;
		search: string;
		backToGroup: string;
		backToList: string;
		ratingUnavailable: string;
		notPlayed: string;
		createGroup: string;
		groupName: string;
		description: string;
		timeControl: string;
		hasTournament: string;
		groupType: string;
		trainingOnly: string;
		tournamentOnly: string;
		trainingAndTournament: string;
		schedule: string;
		time: string;
		except: string;
		plus: string;
		startDate: string;
		endDate: string;
		location: string;
		event: string;
		newEvent: string;
		selectEvent: string;
		noSchedule: string;
		excludedDates: string;
		addExclusion: string;
		cancelled: string;
		trainers: string;
		role: string;
		roleLeader: string;
		roleParticipant: string;
		contact: string;
		tournamentLink: string;
		generateRounds: string;
		regenerateRounds: string;
		regenerateWarning: string;
		board: string;
		white: string;
		black: string;
		noResult: string;
		everyWeek: string;
		everyOtherWeek: string;
		showParticipants: string;
		showStandings: string;
		ssfGroupId: string;
		ssfTournamentGroupId: string;
		fetchFromSsf: string;
		ssfFetching: string;
		ssfFetchError: string;
		ssfPreviewConfirm: string;
		results: string;
		tiebreak: string;
		loadingResults: string;
		resultsFetchError: string;
		ssfTeamNotice: string;
		ssfNotStarted: string;
		registeredPlayers: string;
		fullResults: string;
	};
	tournament: {
		title: string;
		subtitle: string;
		createTournament: string;
		manageRounds: string;
		dates: string;
		sectionUpcoming: string;
		manageRoundsHelp: string;
		notManagedNote: string;
		noTournaments: string;
		tournamentName: string;
		category: string;
		categories: {
			junior: string;
			youth: string;
			senior: string;
			mixed: string;
		};
		status: string;
		statuses: {
			planned: string;
			active: string;
			completed: string;
		};
		statusAuto: string;
		statusAutoHint: string;
		statusManualHint: string;
		statusManualSsfHint: string;
		addToCalendarLocalHint: string;
		sectionInfo: string;
		sectionDatesStatus: string;
		sectionPlayers: string;
		editTournament: string;
		refreshFromSsf: string;
		ssfFetchError: string;
		fullResults: string;
		ongoing: string;
		pastTournaments: string;
		format: string;
		formats: {
			roundRobin: string;
		};
		startDate: string;
		endDate: string;
		externalLink: string;
		descriptionHint: string;
		registration: string;
		registrationLink: string;
		infoHint: string;
		contact: string;
		invitation: string;
		linkOrNoteHint: string;
		invitationLink: string;
		addToCalendar: string;
		addToCalendarHint: string;
		linkedEvent: string;
		ssfBacked: string;
		ssfBackedHint: string;
		ssfGroupNotFound: string;
		ssfBackedNote: string;
		ssfGroupName: string;
		ssfParentTournament: string;
		ssfTeamNotice: string;
		ssfNotStarted: string;
		registeredPlayers: string;
		overview: string;
		viewTournament: string;
		backToList: string;
	};
	calendar: {
		title: string;
		subtitle: string;
		today: string;
		viewTournament: string;
		noEvents: string;
		time: string;
		location: string;
		moreEvents: string;
		allDay: string;
		repeatsUntil: string;
		noEndDate: string;
		month: string;
		week: string;
		day: string;
		days: {
			mon: string;
			tue: string;
			wed: string;
			thu: string;
			fri: string;
			sat: string;
			sun: string;
		};
		eventCategories: {
			training: string;
			tournament: string;
			junior: string;
			allsvenskan: string;
			skolschack: string;
			other: string;
		};
		allCategories: string;
		recurring: string;
		weekly: string;
		biweekly: string;
		edit: string;
		delete: string;
		deleteConfirm: string;
		deleteThisOnly: string;
		deleteSeries: string;
		createEvent: string;
		addToExisting: string;
		addSession: string;
		chooseOne: string;
		saving: string;
		saveFailed: string;
	};
	carousel: {
		addImages: string;
		editImages: string;
		removeImage: string;
		moveUp: string;
		moveDown: string;
		noImages: string;
		displayMode: string;
		modes: { slider: string; carousel: string };
		autoplay: string;
		interval: string;
		visibleItems: string;
		aspectRatio: string;
		cellSizing: string;
		exactHeight: string;
		cellHeight: string;
		aspectRatios: {
			'16:9': string;
			'4:3': string;
			'1:1': string;
			'3:4': string;
			'9:16': string;
			auto: string;
		};
		imageFit: string;
		fits: { cover: string; contain: string };
		backdropStyle: string;
		backdrops: { blurred: string; black: string };
		constrain: string;
		constraints: { none: string; width: string; height: string };
		constraintWidth: string;
		constraintHeight: string;
		alignment: string;
		alignments: { left: string; center: string; right: string };
		prev: string;
		next: string;
		slideOf: string;
		allowFullscreen: string;
		enterFullscreen: string;
		exitFullscreen: string;
	};
	chessGame: {
		title: string;
		pgn: string;
		pgnHelp: string;
		empty: string;
		readError: string;
		noGames: string;
		gamesFound: string;
		illegalMove: string;
		invalidStart: string;
		game: string;
		display: string;
		orientation: string;
		orientations: { auto: string; white: string; black: string };
		moveList: string;
		moveLists: {
			auto: string;
			right: string;
			bottom: string;
			none: string;
		};
		puzzle: string;
		puzzleHelp: string;
		startPly: string;
		startPlyHelp: string;
		startAtLast: string;
		useCurrent: string;
		useCurrentHelp: string;
		showMoveList: string;
		hideMoveList: string;
		lichessLinks: string;
		lichessLinksHelp: string;
		// Strings of the Lichess viewer itself, keyed as in its translation.js.
		viewer: Record< string, string >;
	};
	today: {
		title: string;
		note: string;
		loading: string;
		loadError: string;
		empty: string;
	};
	qr: {
		title: string;
		subtitle: string;
		create: string;
		edit: string;
		empty: string;
		loadError: string;
		saveError: string;
		deleteError: string;
		name: string;
		nameHelp: string;
		address: string;
		addressHelp: string;
		slugWarning: string;
		invalidAddress: string;
		missingTarget: string;
		notFound: string;
		downloadSvg: string;
		downloadPng: string;
		pngSize: string;
		downloadHelp: string;
		ownedByOther: string;
	};
	ranking: {
		title: string;
		ratingPeriod: string;
		eloType: string;
		memberType: string;
		standard: string;
		rapid: string;
		blitz: string;
		all: string;
		women: string;
		juniors: string;
		cadets: string;
		veterans: string;
		minors: string;
		kids: string;
		rank: string;
		titleCol: string;
		firstName: string;
		lastName: string;
		rating: string;
		showing: string;
		players: string;
		noPlayers: string;
		of: string;
	};
	common: {
		loading: string;
		save: string;
		cancel: string;
		confirm: string;
		delete: string;
		edit: string;
		copy: string;
		here: string;
		add: string;
		layout: string;
		layoutCards: string;
		layoutList: string;
		// Inspector panel listing which fields an overview block renders.
		fields: string;
	};
}

const translations: Translations = {
	training: {
		title: __( 'Training', 'rockaden-chess' ),
		subtitle: __(
			'Training groups and round-robin tournaments.',
			'rockaden-chess'
		),
		participants: __( 'Participants', 'rockaden-chess' ),
		participantCount: __( 'Participant count', 'rockaden-chess' ),
		sessions: __( 'Sessions', 'rockaden-chess' ),
		standings: __( 'Standings', 'rockaden-chess' ),
		attendance: __( 'Attendance', 'rockaden-chess' ),
		pairings: __( 'Pairings', 'rockaden-chess' ),
		round: __( 'Round', 'rockaden-chess' ),
		result: __( 'Result', 'rockaden-chess' ),
		present: __( 'Present', 'rockaden-chess' ),
		absent: __( 'Absent', 'rockaden-chess' ),
		points: __( 'Points', 'rockaden-chess' ),
		played: __( 'Played', 'rockaden-chess' ),
		wins: __( 'W', 'rockaden-chess' ),
		draws: __( 'D', 'rockaden-chess' ),
		losses: __( 'L', 'rockaden-chess' ),
		rating: __( 'Elo', 'rockaden-chess' ),
		classical: __( 'Classical', 'rockaden-chess' ),
		rapid: __( 'Rapid', 'rockaden-chess' ),
		blitz: __( 'Blitz', 'rockaden-chess' ),
		bye: __( 'Bye', 'rockaden-chess' ),
		postponed: __( 'Postponed', 'rockaden-chess' ),
		// 'adj' abbreviates adjudicated (a ruling), not adjourned.
		adjudicated: __( 'adj', 'rockaden-chess' ),
		semester: __( 'Semester', 'rockaden-chess' ),
		audience: __( 'Audience', 'rockaden-chess' ),
		audiences: {
			junior: __( 'Junior', 'rockaden-chess' ),
			// Not "Mixed" — this is the public column heading for groups with no
			// age restriction, so it says what a visitor needs to know.
			mixed: __( 'All ages', 'rockaden-chess' ),
		},
		startSession: __( 'Start Session', 'rockaden-chess' ),
		saveAttendance: __( 'Save Attendance', 'rockaden-chess' ),
		saveResults: __( 'Save Results', 'rockaden-chess' ),
		addParticipant: __( 'Add Participant', 'rockaden-chess' ),
		removeParticipant: __( 'Remove', 'rockaden-chess' ),
		noGroups: __( 'No training groups yet.', 'rockaden-chess' ),
		pastGroups: __( 'Past training groups', 'rockaden-chess' ),
		statusHidden: __( 'Hidden', 'rockaden-chess' ),
		copyGroup: __( 'Copy training group', 'rockaden-chess' ),
		copyParticipants: __( 'Copy participants', 'rockaden-chess' ),
		copySuffix: __( 'copy', 'rockaden-chess' ),
		tournament: __( 'Tournament', 'rockaden-chess' ),
		active: __( 'Active', 'rockaden-chess' ),
		inactive: __( 'Inactive', 'rockaden-chess' ),
		notes: __( 'Notes', 'rockaden-chess' ),
		saveNotes: __( 'Save Notes', 'rockaden-chess' ),
		rank: __( '#', 'rockaden-chess' ),
		name: __( 'Name', 'rockaden-chess' ),
		search: __( 'Search…', 'rockaden-chess' ),
		backToGroup: __( 'Back to group', 'rockaden-chess' ),
		backToList: __( 'Back to training', 'rockaden-chess' ),
		ratingUnavailable: __( '-', 'rockaden-chess' ),
		notPlayed: __( 'Not played', 'rockaden-chess' ),
		createGroup: __( 'Create Group', 'rockaden-chess' ),
		groupName: __( 'Group Name', 'rockaden-chess' ),
		description: __( 'Description', 'rockaden-chess' ),
		timeControl: __( 'Time Control', 'rockaden-chess' ),
		hasTournament: __( 'Has Tournament', 'rockaden-chess' ),
		groupType: __( 'Group Type', 'rockaden-chess' ),
		trainingOnly: __( 'Training', 'rockaden-chess' ),
		tournamentOnly: __( 'Tournament', 'rockaden-chess' ),
		trainingAndTournament: __( 'Training & Tournament', 'rockaden-chess' ),
		schedule: __( 'Schedule', 'rockaden-chess' ),
		time: __( 'Time', 'rockaden-chess' ),
		except: __( 'except', 'rockaden-chess' ),
		plus: __( 'plus', 'rockaden-chess' ),
		startDate: __( 'Start Date', 'rockaden-chess' ),
		endDate: __( 'End Date', 'rockaden-chess' ),
		location: __( 'Location', 'rockaden-chess' ),
		event: __( 'Event', 'rockaden-chess' ),
		newEvent: __( 'New Event', 'rockaden-chess' ),
		selectEvent: __( 'Select event…', 'rockaden-chess' ),
		noSchedule: __( 'No schedule linked.', 'rockaden-chess' ),
		excludedDates: __( 'Excluded Dates', 'rockaden-chess' ),
		addExclusion: __( 'Exclude', 'rockaden-chess' ),
		cancelled: __( 'Cancelled', 'rockaden-chess' ),
		trainers: __( 'Trainers', 'rockaden-chess' ),
		role: __( 'Role', 'rockaden-chess' ),
		roleLeader: __( 'Leader', 'rockaden-chess' ),
		roleParticipant: __( 'Participant', 'rockaden-chess' ),
		contact: __( 'Contact', 'rockaden-chess' ),
		tournamentLink: __( 'Tournament (schack.se)', 'rockaden-chess' ),
		generateRounds: __( 'Generate Rounds', 'rockaden-chess' ),
		regenerateRounds: __( 'Regenerate Rounds', 'rockaden-chess' ),
		regenerateWarning: __(
			'Regenerating rounds will erase existing results. Continue?',
			'rockaden-chess'
		),
		board: __( 'Board', 'rockaden-chess' ),
		white: __( 'White', 'rockaden-chess' ),
		black: __( 'Black', 'rockaden-chess' ),
		noResult: __( '—', 'rockaden-chess' ),
		everyWeek: __( 'Every', 'rockaden-chess' ),
		everyOtherWeek: __( 'Every other', 'rockaden-chess' ),
		showParticipants: __( 'Show participants', 'rockaden-chess' ),
		showStandings: __( 'Show standings', 'rockaden-chess' ),
		ssfGroupId: __( 'SSF Group ID', 'rockaden-chess' ),
		ssfTournamentGroupId: __( 'SSF Tournament Group ID', 'rockaden-chess' ),
		fetchFromSsf: __( 'Fetch from SSF', 'rockaden-chess' ),
		ssfFetching: __( 'Fetching…', 'rockaden-chess' ),
		ssfFetchError: __( 'Could not fetch SSF data', 'rockaden-chess' ),
		ssfPreviewConfirm: __( 'Apply', 'rockaden-chess' ),
		results: __( 'Results', 'rockaden-chess' ),
		// Tie-break points; Swedish 'KP' (kvalitetspoäng).
		tiebreak: __( 'TB', 'rockaden-chess' ),
		loadingResults: __( 'Loading results…', 'rockaden-chess' ),
		resultsFetchError: __( 'Could not load results.', 'rockaden-chess' ),
		ssfTeamNotice: __(
			'This is a team tournament — its results are not shown here.',
			'rockaden-chess'
		),
		ssfNotStarted: __(
			"This tournament hasn't started yet — showing the registered players.",
			'rockaden-chess'
		),
		registeredPlayers: __( 'Registered players', 'rockaden-chess' ),
		fullResults: __( 'Full results', 'rockaden-chess' ),
	},
	tournament: {
		title: __( 'Tournaments', 'rockaden-chess' ),
		subtitle: __(
			'Club tournaments — round-robin or SSF-backed.',
			'rockaden-chess'
		),
		createTournament: __( 'Create Tournament', 'rockaden-chess' ),
		manageRounds: __( 'Manage players and rounds here', 'rockaden-chess' ),
		dates: __( 'Dates', 'rockaden-chess' ),
		sectionUpcoming: __( 'Upcoming', 'rockaden-chess' ),
		manageRoundsHelp: __(
			'Leave it off if you run the tournament in another program; the tournament page then shows only its information.',
			'rockaden-chess'
		),
		notManagedNote: __(
			'Players and rounds aren’t managed here. To add them, edit the tournament and turn on “Manage players and rounds here”.',
			'rockaden-chess'
		),
		noTournaments: __( 'No tournaments yet.', 'rockaden-chess' ),
		tournamentName: __( 'Tournament name', 'rockaden-chess' ),
		category: __( 'Category', 'rockaden-chess' ),
		categories: {
			junior: __( 'Junior', 'rockaden-chess' ),
			youth: __( 'Youth', 'rockaden-chess' ),
			senior: __( 'Senior', 'rockaden-chess' ),
			mixed: __( 'Mixed', 'rockaden-chess' ),
		},
		status: __( 'Status', 'rockaden-chess' ),
		statuses: {
			planned: __( 'Planned', 'rockaden-chess' ),
			active: __( 'Active', 'rockaden-chess' ),
			completed: __( 'Completed', 'rockaden-chess' ),
		},
		statusAuto: __( 'Automatic', 'rockaden-chess' ),
		statusAutoHint: __(
			'Derived from the start/end dates (and results). A manual choice overrides it.',
			'rockaden-chess'
		),
		statusManualHint: __(
			'No calendar event with an end date, so you choose the status.',
			'rockaden-chess'
		),
		statusManualSsfHint: __(
			'SSF gives no start and end date, so you choose the status.',
			'rockaden-chess'
		),
		addToCalendarLocalHint: __(
			'The tournament’s dates come from the calendar event.',
			'rockaden-chess'
		),
		sectionInfo: __( 'Information', 'rockaden-chess' ),
		sectionDatesStatus: __( 'Dates and status', 'rockaden-chess' ),
		sectionPlayers: __( 'Players and rounds', 'rockaden-chess' ),
		editTournament: __( 'Edit tournament', 'rockaden-chess' ),
		refreshFromSsf: __( 'Fetch / Refresh from SSF', 'rockaden-chess' ),
		ssfFetchError: __( 'Could not fetch from SSF', 'rockaden-chess' ),
		fullResults: __( 'Full results', 'rockaden-chess' ),
		ongoing: __( 'Ongoing', 'rockaden-chess' ),
		pastTournaments: __( 'Past tournaments', 'rockaden-chess' ),
		format: __( 'Format', 'rockaden-chess' ),
		formats: {
			roundRobin: __( 'Round-robin', 'rockaden-chess' ),
		},
		startDate: __( 'Start date', 'rockaden-chess' ),
		endDate: __( 'End date', 'rockaden-chess' ),
		externalLink: __( 'External link', 'rockaden-chess' ),
		descriptionHint: __(
			'Leave a blank line between paragraphs to break the text up on the public page.',
			'rockaden-chess'
		),
		registration: __( 'Registration', 'rockaden-chess' ),
		registrationLink: __( 'Register here', 'rockaden-chess' ),
		infoHint: __( 'Invitation / registration available', 'rockaden-chess' ),
		contact: __( 'Contact', 'rockaden-chess' ),
		invitation: __( 'Invitation', 'rockaden-chess' ),
		linkOrNoteHint: __(
			'A link or a short note. Web addresses are shown as a link.',
			'rockaden-chess'
		),
		invitationLink: __( 'Read the invitation', 'rockaden-chess' ),
		addToCalendar: __( 'Add to calendar', 'rockaden-chess' ),
		addToCalendarHint: __(
			'Creates a calendar event from this tournament’s dates.',
			'rockaden-chess'
		),
		linkedEvent: __( 'Linked calendar event', 'rockaden-chess' ),
		ssfBacked: __( 'SSF group ID (optional)', 'rockaden-chess' ),
		ssfBackedHint: __(
			'Only for tournaments registered on schack.se — leave empty for a tournament you run here. Enter the GROUP id, not the tournament id: a tournament can contain several groups. With it set, standings come from SSF.',
			'rockaden-chess'
		),
		ssfGroupNotFound: __(
			'There is no group with this id on schack.se. Check the id, or clear the field for a tournament you run here.',
			'rockaden-chess'
		),
		ssfBackedNote: __(
			'Standings are pulled from SSF. Local pairings/results are not used.',
			'rockaden-chess'
		),
		ssfGroupName: __( 'Group', 'rockaden-chess' ),
		ssfParentTournament: __( 'Tournament', 'rockaden-chess' ),
		ssfTeamNotice: __(
			'This is a team tournament — its results are not shown here.',
			'rockaden-chess'
		),
		ssfNotStarted: __(
			"This tournament hasn't started yet — showing the registered players.",
			'rockaden-chess'
		),
		registeredPlayers: __( 'Registered players', 'rockaden-chess' ),
		overview: __( 'Overview', 'rockaden-chess' ),
		viewTournament: __( 'View tournament', 'rockaden-chess' ),
		backToList: __( 'Back to tournaments', 'rockaden-chess' ),
	},
	calendar: {
		title: __( 'Calendar', 'rockaden-chess' ),
		subtitle: __(
			'Upcoming events and club activities.',
			'rockaden-chess'
		),
		today: __( 'Today', 'rockaden-chess' ),
		viewTournament: __( 'View tournament', 'rockaden-chess' ),
		noEvents: __( 'No events this day.', 'rockaden-chess' ),
		time: __( 'Time', 'rockaden-chess' ),
		location: __( 'Location', 'rockaden-chess' ),
		moreEvents: __( 'more', 'rockaden-chess' ),
		allDay: __( 'All-day', 'rockaden-chess' ),
		repeatsUntil: __( 'Repeats until', 'rockaden-chess' ),
		noEndDate: __( 'No end date', 'rockaden-chess' ),
		month: __( 'Month', 'rockaden-chess' ),
		week: __( 'Week', 'rockaden-chess' ),
		day: __( 'Day', 'rockaden-chess' ),
		days: {
			mon: __( 'Mon', 'rockaden-chess' ),
			tue: __( 'Tue', 'rockaden-chess' ),
			wed: __( 'Wed', 'rockaden-chess' ),
			thu: __( 'Thu', 'rockaden-chess' ),
			fri: __( 'Fri', 'rockaden-chess' ),
			sat: __( 'Sat', 'rockaden-chess' ),
			sun: __( 'Sun', 'rockaden-chess' ),
		},
		eventCategories: {
			training: __( 'Training', 'rockaden-chess' ),
			tournament: __( 'Tournament', 'rockaden-chess' ),
			junior: __( 'Junior', 'rockaden-chess' ),
			allsvenskan: __( 'Allsvenskan', 'rockaden-chess' ),
			skolschack: __( 'School Chess', 'rockaden-chess' ),
			other: __( 'Other', 'rockaden-chess' ),
		},
		allCategories: __( 'All', 'rockaden-chess' ),
		recurring: __( 'Recurring', 'rockaden-chess' ),
		weekly: __( 'Weekly', 'rockaden-chess' ),
		biweekly: __( 'Biweekly', 'rockaden-chess' ),
		edit: __( 'Edit', 'rockaden-chess' ),
		delete: __( 'Delete', 'rockaden-chess' ),
		deleteConfirm: __( 'Delete this event?', 'rockaden-chess' ),
		deleteThisOnly: __( 'Just this one', 'rockaden-chess' ),
		deleteSeries: __( 'Whole series', 'rockaden-chess' ),
		createEvent: __( 'Create event', 'rockaden-chess' ),
		addToExisting: __( 'Add to an existing event', 'rockaden-chess' ),
		addSession: __( 'Add session', 'rockaden-chess' ),
		chooseOne: __( 'Choose…', 'rockaden-chess' ),
		saving: __( 'Saving…', 'rockaden-chess' ),
		saveFailed: __(
			'Could not add the session. Try again.',
			'rockaden-chess'
		),
	},
	carousel: {
		addImages: __( 'Add images', 'rockaden-chess' ),
		editImages: __( 'Edit images', 'rockaden-chess' ),
		removeImage: __( 'Remove', 'rockaden-chess' ),
		moveUp: __( 'Move up', 'rockaden-chess' ),
		moveDown: __( 'Move down', 'rockaden-chess' ),
		noImages: __( 'No images selected yet.', 'rockaden-chess' ),
		displayMode: __( 'Display mode', 'rockaden-chess' ),
		modes: {
			slider: __( 'Slider', 'rockaden-chess' ),
			carousel: __( 'Carousel', 'rockaden-chess' ),
		},
		autoplay: __( 'Auto-advance', 'rockaden-chess' ),
		interval: __( 'Interval (seconds)', 'rockaden-chess' ),
		visibleItems: __( 'Visible items', 'rockaden-chess' ),
		aspectRatio: __( 'Aspect ratio', 'rockaden-chess' ),
		cellSizing: __( 'Cell sizing', 'rockaden-chess' ),
		exactHeight: __( 'Exact height', 'rockaden-chess' ),
		cellHeight: __( 'Height (px)', 'rockaden-chess' ),
		aspectRatios: {
			'16:9': __( '16:9 (Landscape wide)', 'rockaden-chess' ),
			'4:3': __( '4:3 (Landscape)', 'rockaden-chess' ),
			'1:1': __( '1:1 (Square)', 'rockaden-chess' ),
			'3:4': __( '3:4 (Portrait)', 'rockaden-chess' ),
			'9:16': __( '9:16 (Portrait tall)', 'rockaden-chess' ),
			auto: __( 'Auto', 'rockaden-chess' ),
		},
		imageFit: __( 'Image fit', 'rockaden-chess' ),
		fits: {
			cover: __( 'Fill (crop edges)', 'rockaden-chess' ),
			contain: __( 'Fit whole image', 'rockaden-chess' ),
		},
		backdropStyle: __( 'Backdrop', 'rockaden-chess' ),
		backdrops: {
			blurred: __( 'Blurred image', 'rockaden-chess' ),
			black: __( 'Black bars', 'rockaden-chess' ),
		},
		constrain: __( 'Constrain size', 'rockaden-chess' ),
		constraints: {
			none: __( 'No limit (fill container)', 'rockaden-chess' ),
			width: __( 'By max width', 'rockaden-chess' ),
			height: __( 'By max height', 'rockaden-chess' ),
		},
		constraintWidth: __( 'Max width (px)', 'rockaden-chess' ),
		constraintHeight: __( 'Max height (px)', 'rockaden-chess' ),
		alignment: __( 'Alignment', 'rockaden-chess' ),
		alignments: {
			left: __( 'Left', 'rockaden-chess' ),
			center: __( 'Center', 'rockaden-chess' ),
			right: __( 'Right', 'rockaden-chess' ),
		},
		prev: __( 'Previous', 'rockaden-chess' ),
		next: __( 'Next', 'rockaden-chess' ),
		slideOf: __( 'Slide {n} of {total}', 'rockaden-chess' ),
		allowFullscreen: __( 'Allow fullscreen', 'rockaden-chess' ),
		enterFullscreen: __( 'View fullscreen', 'rockaden-chess' ),
		exitFullscreen: __( 'Close', 'rockaden-chess' ),
	},
	chessGame: {
		title: __( 'Chess Game', 'rockaden-chess' ),
		pgn: __( 'PGN', 'rockaden-chess' ),
		pgnHelp: __(
			'Paste one or more games in PGN format. Comments and variations are shown.',
			'rockaden-chess'
		),
		empty: __( 'Paste a PGN to show the game.', 'rockaden-chess' ),
		readError: __( 'The game could not be read.', 'rockaden-chess' ),
		noGames: __( 'No moves found in the PGN.', 'rockaden-chess' ),
		gamesFound: __( 'Games in this PGN: {n}', 'rockaden-chess' ),
		illegalMove: __(
			'Game {game}: move {move} is illegal or unreadable.',
			'rockaden-chess'
		),
		invalidStart: __(
			'Game {game}: the starting position (FEN) is invalid.',
			'rockaden-chess'
		),
		game: __( 'Game', 'rockaden-chess' ),
		display: __( 'Display', 'rockaden-chess' ),
		orientation: __( 'Board orientation', 'rockaden-chess' ),
		orientations: {
			auto: __( 'From the PGN (white at the bottom)', 'rockaden-chess' ),
			white: __( 'White at the bottom', 'rockaden-chess' ),
			black: __( 'Black at the bottom', 'rockaden-chess' ),
		},
		moveList: __( 'Move list', 'rockaden-chess' ),
		moveLists: {
			auto: __( 'Automatic', 'rockaden-chess' ),
			right: __( 'Right of the board', 'rockaden-chess' ),
			bottom: __( 'Below the board', 'rockaden-chess' ),
			none: __( 'Hidden', 'rockaden-chess' ),
		},
		puzzle: __( 'Puzzle', 'rockaden-chess' ),
		puzzleHelp: __(
			'Hides the move list and the players; readers start at the chosen position and find the continuation.',
			'rockaden-chess'
		),
		startPly: __( 'Start position (half-moves played)', 'rockaden-chess' ),
		startPlyHelp: __(
			"0 is the initial position; 38 is the position after Black's 19th move.",
			'rockaden-chess'
		),
		startAtLast: __( 'Start at the final position', 'rockaden-chess' ),
		useCurrent: __( 'Use the position shown', 'rockaden-chess' ),
		useCurrentHelp: __(
			'Step through the preview, then click to start the game there.',
			'rockaden-chess'
		),
		showMoveList: __( 'Show move list', 'rockaden-chess' ),
		hideMoveList: __( 'Hide move list', 'rockaden-chess' ),
		lichessLinks: __( 'Links to Lichess', 'rockaden-chess' ),
		lichessLinksHelp: __(
			'Adds "Analysis (lichess.org)" and "Practice (lichess.org)" to the menu. They open the game on lichess.org.',
			'rockaden-chess'
		),
		viewer: {
			flipTheBoard: __( 'Flip the board', 'rockaden-chess' ),
			// Both open lichess.org; the label says so before the click.
			analysisBoard: __( 'Analysis (lichess.org)', 'rockaden-chess' ),
			practiceWithComputer: __(
				'Practice (lichess.org)',
				'rockaden-chess'
			),
			getPgn: __( 'Get PGN', 'rockaden-chess' ),
			download: __( 'Download', 'rockaden-chess' ),
			viewOnLichess: __( 'View on Lichess', 'rockaden-chess' ),
			viewOnSite: __( 'View on site', 'rockaden-chess' ),
			menu: __( 'Menu', 'rockaden-chess' ),
			'aria.first': __( 'Go to first move', 'rockaden-chess' ),
			'aria.prev': __( 'Go to previous move', 'rockaden-chess' ),
			'aria.next': __( 'Go to next move', 'rockaden-chess' ),
			'aria.last': __( 'Go to last move', 'rockaden-chess' ),
			'aria.gameMoves': __( 'Game moves', 'rockaden-chess' ),
			'aria.gameResult': __( 'Game result', 'rockaden-chess' ),
			'aria.variation': __( 'Variation', 'rockaden-chess' ),
			'aria.navigationControls': __(
				'Game navigation controls',
				'rockaden-chess'
			),
			// translators: %s is a Lichess username.
			'aria.viewProfileOnLichess': __(
				"View %s's profile on Lichess",
				'rockaden-chess'
			),
			// translators: %1$s is the white player, %2$s the black player, %3$s the result.
			'aria.chessGameBetween': __(
				'Chess game between %1$s as white and %2$s as black. %3$s',
				'rockaden-chess'
			),
			'aria.gameInProgress': __( 'Game in progress', 'rockaden-chess' ),
			'aria.whiteWins': __( 'White wins', 'rockaden-chess' ),
			'aria.blackWins': __( 'Black wins', 'rockaden-chess' ),
			'aria.draw': __( 'Draw', 'rockaden-chess' ),
			'aria.unknownPlayer': __( 'Unknown player', 'rockaden-chess' ),
			// translators: %s is a rating number.
			'aria.rated': __( 'rated %s', 'rockaden-chess' ),
			// translators: %1$s is the move number, %2$s the side to move, %3$s the spoken move.
			'aria.move': __( 'Move %1$s, %2$s, %3$s', 'rockaden-chess' ),
			'aria.white': __( 'white', 'rockaden-chess' ),
			'aria.black': __( 'black', 'rockaden-chess' ),
			// translators: %s is the time left on a clock.
			'aria.remaining': __( '%s remaining', 'rockaden-chess' ),
			// translators: %s is a link text.
			'aria.linkOpensInNewTab': __(
				'%s, link, opens in new tab',
				'rockaden-chess'
			),
			'aria.accessibleChessboard': __(
				'Accessible chessboard',
				'rockaden-chess'
			),
			'aria.piece.king': __( 'king', 'rockaden-chess' ),
			'aria.piece.queen': __( 'queen', 'rockaden-chess' ),
			'aria.piece.rook': __( 'rook', 'rockaden-chess' ),
			'aria.piece.bishop': __( 'bishop', 'rockaden-chess' ),
			'aria.piece.knight': __( 'knight', 'rockaden-chess' ),
			'aria.piece.pawn': __( 'pawn', 'rockaden-chess' ),
			'aria.empty': __( 'empty', 'rockaden-chess' ),
			'san.takes': __( 'takes', 'rockaden-chess' ),
			'san.check': __( 'check', 'rockaden-chess' ),
			'san.checkmate': __( 'checkmate', 'rockaden-chess' ),
			'san.promotesTo': __( 'promotes to', 'rockaden-chess' ),
			'san.droppedOn': __( 'dropped on', 'rockaden-chess' ),
			'san.longCastling': __( 'long castling', 'rockaden-chess' ),
			'san.shortCastling': __( 'short castling', 'rockaden-chess' ),
		},
	},
	today: {
		title: __( 'Today', 'rockaden-chess' ),
		note: __(
			'Tournaments being played today. One that ends today may be missing until results are reported.',
			'rockaden-chess'
		),
		loading: __( 'Loading tournaments…', 'rockaden-chess' ),
		loadError: __( 'Could not load tournaments.', 'rockaden-chess' ),
		empty: __( 'No tournaments are being played today.', 'rockaden-chess' ),
	},
	qr: {
		title: __( 'QR Codes', 'rockaden-chess' ),
		subtitle: __(
			'QR codes for handouts and posters. Download them for print, or show one on a page with the QR Code block.',
			'rockaden-chess'
		),
		create: __( 'New QR code', 'rockaden-chess' ),
		edit: __( 'Edit QR code', 'rockaden-chess' ),
		empty: __( 'No QR codes yet.', 'rockaden-chess' ),
		loadError: __( 'Could not load the QR codes.', 'rockaden-chess' ),
		saveError: __( 'Could not save the QR code.', 'rockaden-chess' ),
		deleteError: __( 'Could not delete the QR code.', 'rockaden-chess' ),
		name: __( 'Name (optional)', 'rockaden-chess' ),
		nameHelp: __(
			'What the code is for, e.g. “Winter tournament 2027 – sign-up”. Shown on the card and used as the file name. Leave it empty to use the address.',
			'rockaden-chess'
		),
		address: __( 'Target address', 'rockaden-chess' ),
		addressHelp: __(
			'A full address (https://…) or a path on this site, such as /bli-medlem/. The code contains this address directly.',
			'rockaden-chess'
		),
		slugWarning: __(
			'Keep the slug of the page it points to: renaming a page’s address breaks every printed code that points to it.',
			'rockaden-chess'
		),
		invalidAddress: __(
			'Enter a full http(s) address, or a path starting with /.',
			'rockaden-chess'
		),
		missingTarget: __(
			'Nothing found at this address (404). A printed code pointing here won’t work.',
			'rockaden-chess'
		),
		notFound: __( 'Not found (404)', 'rockaden-chess' ),
		downloadSvg: __( 'Download SVG', 'rockaden-chess' ),
		downloadPng: __( 'Download PNG', 'rockaden-chess' ),
		pngSize: __( 'PNG size', 'rockaden-chess' ),
		downloadHelp: __(
			'SVG is best for print: it stays sharp at any size. PNG is for Word, Canva and the like.',
			'rockaden-chess'
		),
		ownedByOther: __(
			'Created by someone else; only an editor can change it.',
			'rockaden-chess'
		),
	},
	ranking: {
		title: __( 'Ranking List', 'rockaden-chess' ),
		ratingPeriod: __( 'Rating Period', 'rockaden-chess' ),
		eloType: __( 'ELO Type', 'rockaden-chess' ),
		memberType: __( 'Member Type', 'rockaden-chess' ),
		standard: __( 'Standard', 'rockaden-chess' ),
		rapid: __( 'Rapid', 'rockaden-chess' ),
		blitz: __( 'Blitz', 'rockaden-chess' ),
		all: __( 'All', 'rockaden-chess' ),
		women: __( 'Women', 'rockaden-chess' ),
		juniors: __( 'Juniors', 'rockaden-chess' ),
		cadets: __( 'Cadets', 'rockaden-chess' ),
		veterans: __( 'Veterans', 'rockaden-chess' ),
		minors: __( 'Minors', 'rockaden-chess' ),
		kids: __( 'Kids', 'rockaden-chess' ),
		rank: __( '#', 'rockaden-chess' ),
		titleCol: __( 'Title', 'rockaden-chess' ),
		firstName: __( 'First Name', 'rockaden-chess' ),
		lastName: __( 'Last Name', 'rockaden-chess' ),
		rating: __( 'Rating', 'rockaden-chess' ),
		showing: __( 'Showing', 'rockaden-chess' ),
		players: __( 'players', 'rockaden-chess' ),
		noPlayers: __( 'No players found.', 'rockaden-chess' ),
		of: __( 'of', 'rockaden-chess' ),
	},
	common: {
		loading: __( 'Loading…', 'rockaden-chess' ),
		save: __( 'Save', 'rockaden-chess' ),
		cancel: __( 'Cancel', 'rockaden-chess' ),
		confirm: __( 'Confirm', 'rockaden-chess' ),
		delete: __( 'Delete', 'rockaden-chess' ),
		edit: __( 'Edit', 'rockaden-chess' ),
		copy: __( 'Copy', 'rockaden-chess' ),
		here: __( 'here', 'rockaden-chess' ),
		add: __( 'Add', 'rockaden-chess' ),
		layout: __( 'Layout', 'rockaden-chess' ),
		layoutCards: __( 'Cards', 'rockaden-chess' ),
		layoutList: __( 'List', 'rockaden-chess' ),
		fields: __( 'Fields', 'rockaden-chess' ),
	},
};

export function toLanguage( locale: string ): Language {
	return locale.startsWith( 'sv' ) ? 'sv' : 'en';
}

// The `language` parameter is kept for backwards-compat with existing
// call sites; gettext drives the active locale, so we ignore the arg.
export function getTranslation( language?: Language ): Translations {
	void language;
	return translations;
}
