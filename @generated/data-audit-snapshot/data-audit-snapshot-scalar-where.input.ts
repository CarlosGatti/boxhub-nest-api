import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class DataAuditSnapshotScalarWhereInput {

    @Field(() => [DataAuditSnapshotScalarWhereInput], {nullable:true})
    AND?: Array<DataAuditSnapshotScalarWhereInput>;

    @Field(() => [DataAuditSnapshotScalarWhereInput], {nullable:true})
    OR?: Array<DataAuditSnapshotScalarWhereInput>;

    @Field(() => [DataAuditSnapshotScalarWhereInput], {nullable:true})
    NOT?: Array<DataAuditSnapshotScalarWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    auditRunId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    sourceEndpoint?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    sourceRecordId?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    sourceRecordType?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    payloadHash?: StringFilter;

    @Field(() => JsonFilter, {nullable:true})
    rawPayload?: JsonFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    fetchedAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;
}
