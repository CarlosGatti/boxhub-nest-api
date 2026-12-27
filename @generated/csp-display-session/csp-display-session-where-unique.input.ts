import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplaySessionWhereInput } from './csp-display-session-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { CspDisplayProfileRelationFilter } from '../csp-display-profile/csp-display-profile-relation-filter.input';

@InputType()
export class CspDisplaySessionWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    tokenHash?: string;

    @Field(() => [CspDisplaySessionWhereInput], {nullable:true})
    AND?: Array<CspDisplaySessionWhereInput>;

    @Field(() => [CspDisplaySessionWhereInput], {nullable:true})
    OR?: Array<CspDisplaySessionWhereInput>;

    @Field(() => [CspDisplaySessionWhereInput], {nullable:true})
    NOT?: Array<CspDisplaySessionWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    profileId?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    expiresAt?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    revokedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    lastSyncAt?: DateTimeNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => CspDisplayProfileRelationFilter, {nullable:true})
    profile?: CspDisplayProfileRelationFilter;
}
