import React, { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import AddressModal from '../../components/AddressModal/AddressModal'

const styles = {
  reviewList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  reviewCard: {
    border: '1px solid #f1f1f1',
    borderRadius: '16px',
    padding: '18px',
    background: '#fffdfc'
  },
  reviewCardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px'
  },
  ratingPill: {
    background: 'tomato',
    color: '#fff',
    padding: '2px 10px',
    borderRadius: '999px',
    fontWeight: '600'
  },
  reviewMeta: {
    margin: '6px 0',
    color: '#7a7a7a',
    fontSize: '14px'
  },
  reviewBody: {
    margin: '0',
    color: '#333',
    lineHeight: '1.5'
  },
  photoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '16px'
  },
  photoCard: {
    borderRadius: '16px',
    overflow: 'hidden',
    border: '1px solid #f1f1f1'
  },
  photoImg: {
    width: '100%',
    height: '140px',
    objectFit: 'cover',
    display: 'block'
  },
  photoPlaceholder: {
    width: '100%',
    height: '140px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#fff4f2',
    fontSize: '32px'
  },
  photoCaption: {
    margin: '0',
    padding: '10px 12px',
    fontSize: '14px',
    color: '#444'
  },
  profileTabs: {
    display: 'inline-flex',
    border: '1px solid #f0f0f0',
    borderRadius: '999px',
    overflow: 'hidden',
    background: '#fff'
  },
  profileTab: {
    border: 'none',
    background: 'transparent',
    padding: '8px 18px',
    fontWeight: '600',
    color: '#777',
    cursor: 'pointer'
  },
  profileTabActive: {
    background: 'tomato',
    color: '#fff'
  },
  followersList: {
    marginTop: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  followerCard: {
    border: '1px solid #f1f1f1',
    borderRadius: '12px',
    padding: '12px',
    display: 'flex',
    gap: '12px',
    alignItems: 'center'
  },
  followerAvatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: '#fff1ef',
    color: 'tomato',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700'
  },
  followerName: {
    margin: '0',
    fontWeight: '600'
  },
  followerHandle: {
    margin: '2px 0 0',
    color: '#999',
    fontSize: '13px'
  },
  activityList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  activityCard: {
    border: '1px solid #f1f1f1',
    borderRadius: '14px',
    padding: '14px 18px',
    display: 'flex',
    justifyContent: 'space-between'
  },
  activityTitle: {
    margin: '0',
    fontWeight: '600'
  },
  activitySubtitle: {
    margin: '4px 0 0',
    color: '#777',
    fontSize: '14px'
  },
  activityMeta: {
    color: '#999',
    fontSize: '13px'
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '18px'
  },
  cardTile: {
    border: '1px solid #f1f1f1',
    borderRadius: '18px',
    padding: '18px',
    background: '#fff',
    textAlign: 'left'
  },
  addCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    cursor: 'pointer',
    color: '#777',
    borderStyle: 'dashed'
  },
  addIcon: {
    fontSize: '28px',
    color: 'tomato'
  },
  cardTitle: {
    margin: '0',
    fontWeight: '600'
  },
  cardText: {
    margin: '6px 0 0',
    color: '#777',
    fontSize: '14px'
  },
  cardMeta: {
    margin: '6px 0',
    color: '#999',
    fontSize: '13px'
  },
  cardActions: {
    display: 'flex',
    gap: '16px',
    marginTop: '12px'
  },
  cardActionButton: {
    border: 'none',
    background: 'transparent',
    color: 'tomato',
    cursor: 'pointer',
    fontWeight: '600'
  },
  cardActionButtonMuted: {
    color: '#bbb'
  },
  bookingList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  bookingCard: {
    border: '1px solid #f1f1f1',
    borderRadius: '14px',
    padding: '16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  bookingTitle: {
    margin: '0',
    fontWeight: '600'
  },
  bookingMeta: {
    margin: '6px 0 0',
    color: '#777',
    fontSize: '14px'
  },
  profilePage: {
    padding: '40px 0 60px',
    background: '#fff'
  },
  profileEditButton: {
    backgroundColor: 'tomato',
    color: 'white'
  },
  profileHero: {
    background: 'linear-gradient(135deg, #fff4f2, #ffe0da)',
    borderBottom: '1px solid rgba(255, 99, 71, 0.1)'
  },
  profileCover: {
    height: '150px',
    background: 'url(\'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=60\') center/cover',
    borderRadius: '16px 16px 0 0'
  },
  profileHeroContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '24px'
  },
  profileAvatarLarge: {
    width: '76px',
    height: '76px',
    borderRadius: '50%',
    background: 'tomato',
    color: '#fff',
    fontSize: '32px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 10px 30px rgba(255, 99, 71, 0.35)'
  },
  profileHeroTextH1: {
    margin: '0',
    fontSize: '28px'
  },
  profileHeroTextP: {
    margin: '6px 0 0',
    color: '#6d6d6d'
  },
  editProfileBtn: {
    marginLeft: 'auto',
    background: 'tomato',
    border: 'none',
    color: '#fff',
    padding: '10px 18px',
    borderRadius: '999px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 12px 24px rgba(255, 99, 71, 0.3)'
  },
  profileStats: {
    display: 'flex',
    gap: '32px',
    padding: '0 24px 24px'
  },
  statItem: {
    textAlign: 'center'
  },
  statValue: {
    fontSize: '20px',
    fontWeight: '700',
    margin: '0'
  },
  statLabel: {
    margin: '4px 0 0',
    color: '#7c7c7c',
    fontSize: '13px'
  },
  profileBody: {
    maxWidth: '1100px',
    margin: '32px auto 0',
    display: 'flex',
    gap: '24px',
    padding: '0 20px'
  },
  profileSidebar: {
    width: '260px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  sidebarSection: {
    background: '#fff',
    border: '1px solid #f0f0f0',
    borderRadius: '16px',
    padding: '18px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  sidebarTitle: {
    margin: '0',
    fontSize: '13px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    color: '#a0a0a0'
  },
  sidebarLink: {
    border: 'none',
    background: 'transparent',
    textAlign: 'left',
    fontSize: '15px',
    color: '#2c2c2c',
    padding: '6px 0',
    cursor: 'pointer'
  },
  sidebarLinkActive: {
    color: 'tomato',
    fontWeight: '600'
  },
  profileContent: {
    flex: '1'
  },
  contentCard: {
    background: '#fff',
    border: '1px solid #f0f0f0',
    borderRadius: '20px',
    padding: '24px'
  },
  contentCardHeaderH2: {
    margin: '0',
    fontSize: '24px'
  },
  settingsPanel: {
    display: 'flex',
    gap: '24px'
  },
  settingsNav: {
    width: '220px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  settingsNavBtn: {
    border: '1px solid #f2f2f2',
    borderRadius: '12px',
    padding: '12px 16px',
    background: '#fff',
    textAlign: 'left',
    fontWeight: '600',
    color: '#555',
    cursor: 'pointer'
  },
  settingsNavBtnActive: {
    borderColor: 'tomato',
    color: 'tomato',
    background: '#fff5f4'
  },
  settingsContent: {
    flex: '1',
    border: '1px solid #f2f2f2',
    borderRadius: '18px',
    padding: '24px 28px',
    background: '#fff'
  },
  settingsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '16px',
    marginBottom: '20px'
  },
  settingsTitle: {
    margin: '0',
    fontSize: '20px',
    fontWeight: '600'
  },
  settingsDescription: {
    margin: '6px 0 0',
    color: '#757575'
  },
  settingsSaveBtn: {
    border: 'none',
    padding: '8px 16px',
    borderRadius: '999px',
    background: '#ececec',
    color: '#999',
    fontWeight: '600',
    cursor: 'not-allowed'
  },
  settingsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    padding: '16px 0'
  },
  settingsRowHighlight: {
    paddingTop: '0'
  },
  settingsDivider: {
    height: '1px',
    background: '#f1f1f1'
  },
  rowTitle: {
    margin: '0',
    fontWeight: '600',
    fontSize: '16px'
  },
  rowSubtitle: {
    margin: '4px 0 0',
    color: '#8b8b8b',
    fontSize: '14px'
  },
  switch: {
    width: '48px',
    height: '24px',
    borderRadius: '999px',
    border: 'none',
    background: '#d7d7d7',
    position: 'relative',
    cursor: 'pointer',
    transition: 'background 0.2s ease'
  },
  switchSpan: {
    position: 'absolute',
    top: '3px',
    left: '3px',
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    background: '#fff',
    transition: 'transform 0.2s ease',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)'
  },
  switchOn: {
    background: 'tomato'
  },
  switchOnSpan: {
    transform: 'translateX(24px)'
  },
  contentCardHeaderP: {
    margin: '6px 0 0',
    color: '#6d6d6d'
  },
  contentCardMargin: {
    marginTop: '32px'
  },
  emptyState: {
    textAlign: 'center',
    color: '#777'
  },
  emptyIllustration: {
    width: '96px',
    height: '96px',
    borderRadius: '50%',
    background: '#fff4f2',
    margin: '0 auto 18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '36px'
  },
  emptyTitle: {
    fontSize: '18px',
    margin: '0 0 6px',
    color: '#2f2f2f'
  },
  emptySubtitle: {
    margin: '0',
    color: '#7a7a7a'
  },
  profileModalOverlay: {
    position: 'fixed',
    inset: '0',
    background: 'rgba(0, 0, 0, 0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 16px',
    overflowY: 'auto'
  },
  profileModal: {
    background: '#fff',
    borderRadius: '16px',
    width: 'min(720px, 94%)',
    maxHeight: 'calc(100vh - 80px)',
    boxShadow: '0 40px 80px rgba(0, 0, 0, 0.25)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column'
  },
  modalHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '18px 24px',
    borderBottom: '1px solid #f0f0f0'
  },
  modalHeaderH2: {
    margin: '0',
    fontSize: '20px'
  },
  modalClose: {
    border: 'none',
    background: 'transparent',
    fontSize: '28px',
    cursor: 'pointer',
    color: '#999'
  },
  modalCoverPreview: {
    position: 'relative'
  },
  modalCoverImage: {
    height: '180px',
    background: 'url(\'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=60\') center/cover'
  },
  modalAvatarWrapper: {
    position: 'absolute',
    bottom: '-48px',
    left: '40px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  modalAvatar: {
    width: '96px',
    height: '96px',
    borderRadius: '50%',
    background: '#54352c',
    color: '#fff',
    fontSize: '36px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '6px solid #fff',
    boxShadow: '0 16px 32px rgba(0, 0, 0, 0.2)'
  },
  avatarUploadBtn: {
    border: 'none',
    background: '#fff',
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 12px 24px rgba(0, 0, 0, 0.15)',
    cursor: 'pointer'
  },
  coverUploadBtn: {
    position: 'absolute',
    bottom: '16px',
    right: '24px',
    border: 'none',
    background: '#fff',
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 10px 24px rgba(0, 0, 0, 0.15)',
    cursor: 'pointer'
  },
  editModalForm: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginTop: '40px',
    overflowY: 'auto'
  },
  editModalFormLabel: {
    fontSize: '13px',
    color: '#5e5e5e',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  editModalFormInput: {
    border: '1px solid #dfdfdf',
    borderRadius: '10px',
    padding: '10px 12px',
    fontSize: '15px',
    fontFamily: 'inherit',
    background: '#fbfbfb'
  },
  editModalFormInputFocus: {
    outline: 'none',
    borderColor: 'tomato',
    boxShadow: '0 0 0 2px rgba(255, 99, 71, 0.15)'
  },
  editModalFormTextarea: {
    resize: 'none'
  },
  inputWithNoteSmall: {
    color: '#a1a1a1',
    fontSize: '12px'
  },
  inputInline: {
    display: 'flex',
    gap: '8px'
  },
  inputInlineInput: {
    flex: '1'
  },
  textLink: {
    border: 'none',
    background: 'transparent',
    color: 'tomato',
    cursor: 'pointer'
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    marginTop: '16px'
  },
  btnSecondary: {
    borderRadius: '999px',
    padding: '10px 22px',
    fontWeight: '600',
    cursor: 'pointer',
    border: '1px solid transparent',
    background: 'transparent',
    borderColor: 'rgba(255, 99, 71, 0.3)',
    color: '#555'
  },
  btnPrimary: {
    borderRadius: '999px',
    padding: '10px 22px',
    fontWeight: '600',
    cursor: 'pointer',
    border: '1px solid transparent',
    background: 'tomato',
    color: '#fff',
    boxShadow: '0 12px 24px rgba(255, 99, 71, 0.3)'
  }
}

const defaultProfile = {
  name: 'Guest User',
  email: 'guest@example.com',
  phone: '',
  city: '',
  description: '',
  handle: '',
  website: '',
  reviews: [],
  photos: [],
  followers: [],
  following: [],
  recentlyViewed: [],
  addresses: [],
  cards: [],
  bookings: []
}

const notificationOptions = [
  {
    key: 'newsletters',
    title: 'Newsletters',
    description: "Receive newsletter to stay up to date with what's brewing in food industry"
  },
  {
    key: 'promos',
    title: 'Promos and offers',
    description: 'Receive updates about coupons, promotions and money-saving offers'
  },
  {
    key: 'social',
    title: 'Social notifications',
    description: 'Get notified when someone follows your profile or engages with your posts'
  },
  {
    key: 'orders',
    title: 'Orders and purchases',
    description: 'Receive updates related to orders, memberships, table bookings and more'
  },
  {
    key: 'important',
    title: 'Important updates',
    description: 'Receive important updates related to your account'
  }
]

const notificationKeys = notificationOptions.map((option) => option.key)

const ACTIVE_SECTION_KEY = 'profileActiveSection'

const Profile = ({ userProfile }) => {
  const location = useLocation()
  const [profileData, setProfileData] = useState({ ...defaultProfile, ...userProfile })
  const [editForm, setEditForm] = useState(profileData)
  const [isEditing, setIsEditing] = useState(false)
  const [activeSection, setActiveSection] = useState('reviews')
  const [followersTab, setFollowersTab] = useState('followers')
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)
  const [settingsTab, setSettingsTab] = useState('notifications')
  const [notificationPrefs, setNotificationPrefs] = useState(() => {
    const base = { enableAll: false }
    notificationKeys.forEach((key) => {
      base[key] = false
    })
    return base
  })

  const handleSectionChange = useCallback(
    (section) => {
      setActiveSection(section)
      if (section === 'settings') {
        setSettingsTab('notifications')
      }
      if (typeof window !== 'undefined') {
        localStorage.setItem(ACTIVE_SECTION_KEY, section)
      }
    },
    [setSettingsTab]
  )

  useEffect(() => {
    const merged = { ...defaultProfile, ...userProfile }
    setProfileData(merged)
    setEditForm(merged)
  }, [userProfile])

  useEffect(() => {
    const requestedSection = location?.state?.initialSection
    if (requestedSection) {
      handleSectionChange(requestedSection)
      return
    }
    if (typeof window !== 'undefined') {
      const storedSection = localStorage.getItem(ACTIVE_SECTION_KEY)
      if (storedSection) {
        handleSectionChange(storedSection)
      }
    }
  }, [location?.state?.initialSection, handleSectionChange])

  const name = profileData.name || 'Guest User'
  const email = profileData.email || 'guest@example.com'
  const username = name.split(' ')[0]
  const initial = name.charAt(0).toUpperCase()

  const reviews = profileData.reviews || []
  const photos = profileData.photos || []
  const followers = profileData.followers || []
  const following = profileData.following || []
  const recentlyViewed = profileData.recentlyViewed || []
  const addresses = profileData.addresses || []
  const cards = profileData.cards || []
  const bookings = profileData.bookings || []

  const stats = [
    { label: 'Reviews', value: reviews.length },
    { label: 'Photos', value: photos.length },
    { label: 'Followers', value: followers.length }
  ]

  const activityLinks = [
    { key: 'reviews', label: 'Reviews' },
    { key: 'photos', label: 'Photos' },
    { key: 'followers', label: 'Followers' },
    { key: 'recentlyViewed', label: 'Recently Viewed' }
  ]

  const orderingLinks = [{ key: 'addresses', label: 'My addresses' }]
  const paymentLinks = [{ key: 'cards', label: 'Manage Cards' }]
  const bookingLinks = [{ key: 'bookings', label: 'Your Bookings' }]
  const accountLinks = [{ key: 'settings', label: 'Settings' }]

  const cityOptions = ['Visakhapatnam', 'Hyderabad', 'Bengaluru', 'Chennai', 'Mumbai', 'Delhi']

  const handleEditToggle = () => {
    setEditForm(profileData)
    setIsEditing(true)
  }

  const handleFormChange = (field, value) => {
    setEditForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSaveProfile = (event) => {
    event.preventDefault()
    setProfileData(editForm)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditForm(profileData)
    setIsEditing(false)
  }

  const renderEmptyState = (title, subtitle, icon = '📄') => (
    <div style={styles.emptyState}>
      <div style={styles.emptyIllustration}>{icon}</div>
      <p style={styles.emptyTitle}>{title}</p>
      {subtitle && <p style={styles.emptySubtitle}>{subtitle}</p>}
    </div>
  )

  const handleAddressSave = (newAddress) => {
    if (editingAddress) {
      setProfileData((prev) => ({
        ...prev,
        addresses: prev.addresses.map((addr) =>
          addr.id === editingAddress.id ? { ...newAddress, id: editingAddress.id } : addr
        )
      }))
      setEditingAddress(null)
    } else {
      setProfileData((prev) => ({
        ...prev,
        addresses: [...(prev.addresses || []), { ...newAddress, id: Date.now() }]
      }))
    }
  }

  const handleAddressEdit = (address) => {
    setEditingAddress(address)
    setIsAddressModalOpen(true)
  }

  const handleAddressDelete = (addressId) => {
    setProfileData((prev) => ({
      ...prev,
      addresses: prev.addresses.filter((addr) => addr.id !== addressId)
    }))
  }

  const handleToggleAllNotifications = () => {
    setNotificationPrefs((prev) => {
      const nextValue = !prev.enableAll
      const updated = { enableAll: nextValue }
      notificationKeys.forEach((key) => {
        updated[key] = nextValue
      })
      return updated
    })
  }

  const toggleNotificationPreference = (key) => {
    setNotificationPrefs((prev) => {
      const updated = { ...prev, [key]: !prev[key] }
      const allOn = notificationKeys.every((prefKey) =>
        prefKey === key ? !prev[key] : prev[prefKey]
      )
      updated.enableAll = allOn
      return updated
    })
  }

  const getSectionContent = () => {
    switch (activeSection) {
      case 'photos':
        return {
          title: 'Photos',
          subtitle: 'Upload snaps from your favourite meals.',
          body: photos.length ? (
            <div style={styles.photoGrid}>
              {photos.map((photo, index) => {
                const url = typeof photo === 'string' ? photo : photo.url
                return (
                  <div style={styles.photoCard} key={photo.id || index}>
                    {url ? (
                      <img src={url} alt={photo.caption || 'Food shot'} style={styles.photoImg} />
                    ) : (
                      <div style={styles.photoPlaceholder}>🍽️</div>
                    )}
                    {photo.caption && <p style={styles.photoCaption}>{photo.caption}</p>}
                  </div>
                )
              })}
            </div>
          ) : renderEmptyState('No photos yet', 'Upload photos to share your foodie journey.', '📸')
        }
      case 'followers': {
        const activeFollowerList = followersTab === 'followers' ? followers : following
        const emptyCopy =
          followersTab === 'followers'
            ? 'You are not followed by any users yet.'
            : 'You are not following anyone yet.'
        return {
          title: 'Followers',
          subtitle: 'See the people you connect with on Foodie Express.',
          body: (
            <>
              <div style={styles.profileTabs}>
                <button
                  type='button'
                  style={{...styles.profileTab, ...(followersTab === 'following' ? styles.profileTabActive : {})}}
                  onClick={() => setFollowersTab('following')}
                >
                  Following ({following.length})
                </button>
                <button
                  type='button'
                  style={{...styles.profileTab, ...(followersTab === 'followers' ? styles.profileTabActive : {})}}
                  onClick={() => setFollowersTab('followers')}
                >
                  Followers ({followers.length})
                </button>
              </div>
              {activeFollowerList.length ? (
                <div style={styles.followersList}>
                  {activeFollowerList.map((person, index) => (
                    <div style={styles.followerCard} key={person.id || index}>
                      <div style={styles.followerAvatar}>
                        {(person.name || 'F')[0]?.toUpperCase()}
                      </div>
                      <div>
                        <p style={styles.followerName}>{person.name || 'Anonymous foodie'}</p>
                        <p style={styles.followerHandle}>{person.handle || '@foodlover'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                renderEmptyState(emptyCopy, '', '👥')
              )}
            </>
          )
        }
      }
      case 'recentlyViewed':
        return {
          title: 'Recently viewed restaurants',
          subtitle: 'Quickly jump back to places you discovered.',
          body: recentlyViewed.length ? (
            <div style={styles.activityList}>
              {recentlyViewed.map((item, index) => (
                <div style={styles.activityCard} key={item.id || index}>
                  <div>
                    <p style={styles.activityTitle}>{item.name || 'Untitled restaurant'}</p>
                    <p style={styles.activitySubtitle}>{item.cuisine || 'Multi-cuisine'}</p>
                  </div>
                  <span style={styles.activityMeta}>{item.visitedOn || 'Recently'}</span>
                </div>
              ))}
            </div>
          ) : renderEmptyState('Nothing here yet', 'Browse menus to see them listed here.', '🕒')
        }
      case 'addresses':
        return {
          title: 'My addresses',
          subtitle: 'Save delivery locations for faster checkout.',
          body: (
            <>
              <div style={styles.cardGrid}>
                <button
                  type='button'
                  style={{...styles.cardTile, ...styles.addCard}}
                  onClick={() => setIsAddressModalOpen(true)}
                >
                  <span style={styles.addIcon}>＋</span>
                  <p>Add address</p>
                </button>
                {addresses.map((address, index) => (
                  <div style={styles.cardTile} key={address.id || index}>
                    <p style={styles.cardTitle}>{address.saveAs || address.label || 'Home'}</p>
                    <p style={styles.cardText}>{address.details || address.area || 'Add address details here.'}</p>
                    <div style={styles.cardActions}>
                      <button type='button' style={styles.cardActionButton} onClick={() => handleAddressEdit(address)}>Edit</button>
                      <button type='button' style={{...styles.cardActionButton, ...styles.cardActionButtonMuted}} onClick={() => handleAddressDelete(address.id)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
              {!addresses.length &&
                renderEmptyState('No addresses saved yet', 'Add one to place orders easily.', '📍')}
            </>
          )
        }
      case 'settings':
        return {
          title: 'Settings',
          subtitle: 'Manage how and when you hear from us.',
          body: (
            <div style={styles.settingsPanel}>
              <div style={styles.settingsNav}>
                <button
                  type='button'
                  style={{...styles.settingsNavBtn, ...(settingsTab === 'notifications' ? styles.settingsNavBtnActive : {})}}
                  onClick={() => setSettingsTab('notifications')}
                >
                  Notifications
                </button>
                <button
                  type='button'
                  style={{...styles.settingsNavBtn, ...(settingsTab === 'privacy' ? styles.settingsNavBtnActive : {})}}
                  onClick={() => setSettingsTab('privacy')}
                >
                  Privacy & Security
                </button>
              </div>

              {settingsTab === 'notifications' ? (
                <div style={styles.settingsContent}>
                  <div style={styles.settingsHeader}>
                    <div>
                      <p style={styles.settingsTitle}>Notification Preferences</p>
                      <p style={styles.settingsDescription}>Receive updates related to order status, promo codes and more</p>
                    </div>
                    <button type='button' style={styles.settingsSaveBtn}>Save</button>
                  </div>

                  <div style={{...styles.settingsRow, ...styles.settingsRowHighlight}}>
                    <div>
                      <p style={styles.rowTitle}>Enable all</p>
                      <p style={styles.rowSubtitle}>Activate all notifications</p>
                    </div>
                    <button
                      type='button'
                      style={{...styles.switch, ...(notificationPrefs.enableAll ? styles.switchOn : {})}}
                      onClick={handleToggleAllNotifications}
                    >
                      <span style={styles.switchSpan}></span>
                    </button>
                  </div>

                  <div style={styles.settingsDivider}></div>

                  {notificationOptions.map(({ key, title, description }) => (
                    <div key={key} style={styles.settingsRow}>
                      <div>
                        <p style={styles.rowTitle}>{title}</p>
                        <p style={styles.rowSubtitle}>{description}</p>
                      </div>
                      <button
                        type='button'
                        style={{...styles.switch, ...(notificationPrefs[key] ? styles.switchOn : {})}}
                        onClick={() => toggleNotificationPreference(key)}
                      >
                        <span style={{...styles.switchSpan, ...(notificationPrefs[key] ? styles.switchOnSpan : {})}}></span>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={styles.settingsContent}>
                  {renderEmptyState('Privacy controls coming soon', 'We are working on it.', '🔒')}
                </div>
              )}
            </div>
          )
        }
      case 'cards':
        return {
          title: 'Manage cards',
          subtitle: 'Securely store your payment methods.',
          body: cards.length ? (
            <div style={styles.cardGrid}>
              {cards.map((card, index) => (
                <div style={styles.cardTile} key={card.id || index}>
                  <p style={styles.cardTitle}>{card.brand || 'Card ending'}</p>
                  <p style={styles.cardText}>•••• {card.last4 || '0000'}</p>
                  <p style={styles.cardMeta}>Expires {card.expiry || 'MM/YY'}</p>
                  <div style={styles.cardActions}>
                    <button type='button' style={styles.cardActionButton}>Edit</button>
                    <button type='button' style={{...styles.cardActionButton, ...styles.cardActionButtonMuted}}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          ) : renderEmptyState('No saved cards yet', 'Add a card to pay seamlessly.', '💳')
        }
      case 'bookings':
        return {
          title: 'Your bookings',
          subtitle: 'Track upcoming and past table reservations.',
          body: bookings.length ? (
            <div style={styles.bookingList}>
              {bookings.map((booking, index) => (
                <div style={styles.bookingCard} key={booking.id || index}>
                  <div>
                    <p style={styles.bookingTitle}>{booking.restaurant || 'Restaurant name'}</p>
                    <p style={styles.bookingMeta}>
                      {booking.date || 'Date'} · {booking.time || 'Time'} · {booking.guests || '2'} guests
                    </p>
                  </div>
                  <button type='button' className='option-action secondary'>View</button>
                </div>
              ))}
            </div>
          ) : renderEmptyState('No bookings yet', 'Reserve a table to see it listed here.', '📅')
        }
      case 'reviews':
      default:
        return {
          title: 'Reviews',
          subtitle: 'Share your dining experiences to help others.',
          body: reviews.length ? (
            <div style={styles.reviewList}>
              {reviews.map((review, index) => (
                <div style={styles.reviewCard} key={review.id || index}>
                  <div style={styles.reviewCardHeader}>
                    <h3>{review.restaurant || review.title || 'Restaurant name'}</h3>
                    {review.rating && <span style={styles.ratingPill}>{review.rating}</span>}
                  </div>
                  <p style={styles.reviewMeta}>
                    {review.location || 'Unknown location'} · {review.date || 'Recently'}
                  </p>
                  <p style={styles.reviewBody}>{review.comment || 'Delicious food and great ambience!'}</p>
                </div>
              ))}
            </div>
          ) : renderEmptyState(
            `${username}, you have no reviews yet.`,
            'Start reviewing your favourite dishes to build your foodie profile.',
            '📝'
          )
        }
    }
  }

  const sectionContent = getSectionContent()

  return (
    <div style={styles.profilePage}>
      <div style={styles.profileHero}>
        <div style={styles.profileCover}></div>
        <div style={styles.profileHeroContent}>
          <div style={styles.profileAvatarLarge}>{initial}</div>
          <div>
            <h1 style={styles.profileHeroTextH1}>{name}</h1>
            <p style={styles.profileHeroTextP}>{email}</p>
          </div>
          <button style={styles.editProfileBtn} onClick={handleEditToggle}>Edit profile</button>
        </div>
        <div style={styles.profileStats}>
          {stats.map((stat) => (
            <div key={stat.label} style={styles.statItem}>
              <p style={styles.statValue}>{stat.value}</p>
              <p style={styles.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.profileBody}>
        <aside style={styles.profileSidebar}>
          <div style={styles.sidebarSection}>
            <p style={styles.sidebarTitle}>Activity</p>
            {activityLinks.map(({ key, label }) => (
              <button
                key={key}
                style={{...styles.sidebarLink, ...(activeSection === key ? styles.sidebarLinkActive : {})}}
                onClick={() => handleSectionChange(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div style={styles.sidebarSection}>
            <p style={styles.sidebarTitle}>Online Ordering</p>
            {orderingLinks.map(({ key, label }) => (
              <button
                key={key}
                style={{...styles.sidebarLink, ...(activeSection === key ? styles.sidebarLinkActive : {})}}
                onClick={() => handleSectionChange(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div style={styles.sidebarSection}>
            <p style={styles.sidebarTitle}>Payments</p>
            {paymentLinks.map(({ key, label }) => (
              <button
                key={key}
                style={{...styles.sidebarLink, ...(activeSection === key ? styles.sidebarLinkActive : {})}}
                onClick={() => handleSectionChange(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div style={styles.sidebarSection}>
            <p style={styles.sidebarTitle}>Table Booking</p>
            {bookingLinks.map(({ key, label }) => (
              <button
                key={key}
                style={{...styles.sidebarLink, ...(activeSection === key ? styles.sidebarLinkActive : {})}}
                onClick={() => handleSectionChange(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div style={styles.sidebarSection}>
            <p style={styles.sidebarTitle}>Account</p>
            {accountLinks.map(({ key, label }) => (
              <button
                key={key}
                style={{...styles.sidebarLink, ...(activeSection === key ? styles.sidebarLinkActive : {})}}
                onClick={() => handleSectionChange(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </aside>

        <section style={styles.profileContent}>
          <div style={styles.contentCard}>
            <div>
              <h2 style={styles.contentCardHeaderH2}>{sectionContent.title}</h2>
              <p style={styles.contentCardHeaderP}>{sectionContent.subtitle}</p>
            </div>
            <div style={styles.contentCardMargin}>
              {sectionContent.body}
            </div>
          </div>
        </section>
      </div>

      {isEditing && (
        <div style={styles.profileModalOverlay}>
          <div style={styles.profileModal}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalHeaderH2}>Edit profile</h2>
              <button style={styles.modalClose} onClick={handleCancel}>×</button>
            </div>
            <div style={styles.modalCoverPreview}>
              <div style={styles.modalCoverImage}></div>
              <button style={styles.coverUploadBtn} type='button'>
                <span role='img' aria-label='camera'>📷</span>
              </button>
              <div style={styles.modalAvatarWrapper}>
                <div style={styles.modalAvatar}>{initial}</div>
                <button style={styles.avatarUploadBtn} type='button'>
                  <span role='img' aria-label='camera'>📷</span>
                </button>
              </div>
            </div>
            <form style={styles.editModalForm} onSubmit={handleSaveProfile}>
              <label style={styles.editModalFormLabel}>
                Full name
                <input
                  style={styles.editModalFormInput}
                  type='text'
                  value={editForm.name}
                  onChange={(e) => handleFormChange('name', e.target.value)}
                />
              </label>
              <label style={styles.editModalFormLabel}>
                Phone number
                <div>
                  <input
                    style={styles.editModalFormInput}
                    type='tel'
                    value={editForm.phone}
                    onChange={(e) => handleFormChange('phone', e.target.value)}
                    placeholder='Add your phone number'
                  />
                  <small style={styles.inputWithNoteSmall}>You can update your phone number using the Foodie Express app</small>
                </div>
              </label>
              <label style={styles.editModalFormLabel}>
                Email address
                <div style={styles.inputInline}>
                  <input style={{...styles.editModalFormInput, ...styles.inputInlineInput}} type='email' value={editForm.email} readOnly />
                  <button type='button' style={styles.textLink}>Change</button>
                </div>
              </label>
              <label style={styles.editModalFormLabel}>
                City
                <select style={styles.editModalFormInput} value={editForm.city} onChange={(e) => handleFormChange('city', e.target.value)}>
                  <option value=''>Select your city</option>
                  {cityOptions.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </label>
              <label style={styles.editModalFormLabel}>
                Description
                <textarea
                  style={{...styles.editModalFormInput, ...styles.editModalFormTextarea}}
                  rows='3'
                  value={editForm.description}
                  maxLength={150}
                  placeholder='Tell us about yourself'
                  onChange={(e) => handleFormChange('description', e.target.value)}
                />
                <small style={styles.inputWithNoteSmall}>{150 - (editForm.description?.length || 0)} characters remaining</small>
              </label>
              <label style={styles.editModalFormLabel}>
                Handle
                <input
                  style={styles.editModalFormInput}
                  type='text'
                  value={editForm.handle}
                  placeholder='Choose a handle'
                  onChange={(e) => handleFormChange('handle', e.target.value)}
                />
                <small style={styles.inputWithNoteSmall}>You can only change your handle once</small>
              </label>
              <label style={styles.editModalFormLabel}>
                Website
                <input
                  style={styles.editModalFormInput}
                  type='url'
                  value={editForm.website}
                  placeholder='Add a website or social link'
                  onChange={(e) => handleFormChange('website', e.target.value)}
                />
              </label>
              <div style={styles.modalActions}>
                <button type='button' style={styles.btnSecondary} onClick={handleCancel}>Cancel</button>
                <button type='submit' style={styles.btnPrimary}>Update</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AddressModal
        isOpen={isAddressModalOpen}
        onClose={() => { setIsAddressModalOpen(false); setEditingAddress(null) }}
        onSave={handleAddressSave}
        editingAddress={editingAddress}
      />
    </div>
  )
}

export default Profile
