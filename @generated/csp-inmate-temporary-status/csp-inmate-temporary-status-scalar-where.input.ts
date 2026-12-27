import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspInmateTemporaryStatusKindFilter } from '../prisma/enum-csp-inmate-temporary-status-kind-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';

@InputType()
export class CspInmateTemporaryStatusScalarWhereInput {

    @Field(() => [CspInmateTemporaryStatusScalarWhereInput], {nullable:true})
    AND?: Array<CspInmateTemporaryStatusScalarWhereInput>;

    @Field(() => [CspInmateTemporaryStatusScalarWhereInput], {nullable:true})
    OR?: Array<CspInmateTemporaryStatusScalarWhereInput>;

    @Field(() => [CspInmateTemporaryStatusScalarWhereInput], {nullable:true})
    NOT?: Array<CspInmateTemporaryStatusScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    inmateId?: StringFilter;

    @Field(() => EnumCspInmateTemporaryStatusKindFilter, {nullable:true})
    statusKind?: EnumCspInmateTemporaryStatusKindFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    effectiveAt?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    endedAt?: DateTimeNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    note?: StringNullableFilter;
}
