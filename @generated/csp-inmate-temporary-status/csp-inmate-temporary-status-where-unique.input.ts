import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusWhereInput } from './csp-inmate-temporary-status-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspInmateTemporaryStatusKindFilter } from '../prisma/enum-csp-inmate-temporary-status-kind-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { CspInmateRelationFilter } from '../csp-inmate/csp-inmate-relation-filter.input';

@InputType()
export class CspInmateTemporaryStatusWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspInmateTemporaryStatusWhereInput], {nullable:true})
    AND?: Array<CspInmateTemporaryStatusWhereInput>;

    @Field(() => [CspInmateTemporaryStatusWhereInput], {nullable:true})
    OR?: Array<CspInmateTemporaryStatusWhereInput>;

    @Field(() => [CspInmateTemporaryStatusWhereInput], {nullable:true})
    NOT?: Array<CspInmateTemporaryStatusWhereInput>;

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

    @Field(() => CspInmateRelationFilter, {nullable:true})
    inmate?: CspInmateRelationFilter;
}
