import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumCspInmateTemporaryStatusKindWithAggregatesFilter } from '../prisma/enum-csp-inmate-temporary-status-kind-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';

@InputType()
export class CspInmateTemporaryStatusScalarWhereWithAggregatesInput {

    @Field(() => [CspInmateTemporaryStatusScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspInmateTemporaryStatusScalarWhereWithAggregatesInput>;

    @Field(() => [CspInmateTemporaryStatusScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspInmateTemporaryStatusScalarWhereWithAggregatesInput>;

    @Field(() => [CspInmateTemporaryStatusScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspInmateTemporaryStatusScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    inmateId?: StringWithAggregatesFilter;

    @Field(() => EnumCspInmateTemporaryStatusKindWithAggregatesFilter, {nullable:true})
    statusKind?: EnumCspInmateTemporaryStatusKindWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    effectiveAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    endedAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    note?: StringNullableWithAggregatesFilter;
}
