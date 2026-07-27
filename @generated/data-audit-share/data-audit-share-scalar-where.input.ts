import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class DataAuditShareScalarWhereInput {

    @Field(() => [DataAuditShareScalarWhereInput], {nullable:true})
    AND?: Array<DataAuditShareScalarWhereInput>;

    @Field(() => [DataAuditShareScalarWhereInput], {nullable:true})
    OR?: Array<DataAuditShareScalarWhereInput>;

    @Field(() => [DataAuditShareScalarWhereInput], {nullable:true})
    NOT?: Array<DataAuditShareScalarWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    auditRunId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    token?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    title?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    recipientName?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    personalMessage?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    inviteCtaLabel?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    invitePath?: StringNullableFilter;

    @Field(() => JsonFilter, {nullable:true})
    reportPayload?: JsonFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    createdByUserId?: IntNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    viewCount?: IntFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    lastViewedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    expiresAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    revokedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
