import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateFacilityIdInstitutionalIdCompoundUniqueInput } from './csp-inmate-facility-id-institutional-id-compound-unique.input';
import { CspInmateWhereInput } from './csp-inmate-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspInmateRecordStatusFilter } from '../prisma/enum-csp-inmate-record-status-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { CspOperationsFacilityRelationFilter } from '../csp-operations-facility/csp-operations-facility-relation-filter.input';
import { CspHousingAssignmentListRelationFilter } from '../csp-housing-assignment/csp-housing-assignment-list-relation-filter.input';
import { CspInmateTemporaryStatusListRelationFilter } from '../csp-inmate-temporary-status/csp-inmate-temporary-status-list-relation-filter.input';
import { CspDeescalationRequestListRelationFilter } from '../csp-deescalation-request/csp-deescalation-request-list-relation-filter.input';
import { CspPorterAssignmentListRelationFilter } from '../csp-porter-assignment/csp-porter-assignment-list-relation-filter.input';

@InputType()
export class CspInmateWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspInmateFacilityIdInstitutionalIdCompoundUniqueInput, {nullable:true})
    facilityId_institutionalId?: CspInmateFacilityIdInstitutionalIdCompoundUniqueInput;

    @Field(() => [CspInmateWhereInput], {nullable:true})
    AND?: Array<CspInmateWhereInput>;

    @Field(() => [CspInmateWhereInput], {nullable:true})
    OR?: Array<CspInmateWhereInput>;

    @Field(() => [CspInmateWhereInput], {nullable:true})
    NOT?: Array<CspInmateWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    institutionalId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    firstName?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    lastName?: StringFilter;

    @Field(() => EnumCspInmateRecordStatusFilter, {nullable:true})
    recordStatus?: EnumCspInmateRecordStatusFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    archivedAt?: DateTimeNullableFilter;

    @Field(() => CspOperationsFacilityRelationFilter, {nullable:true})
    facility?: CspOperationsFacilityRelationFilter;

    @Field(() => CspHousingAssignmentListRelationFilter, {nullable:true})
    assignments?: CspHousingAssignmentListRelationFilter;

    @Field(() => CspInmateTemporaryStatusListRelationFilter, {nullable:true})
    temporaryStatus?: CspInmateTemporaryStatusListRelationFilter;

    @Field(() => CspDeescalationRequestListRelationFilter, {nullable:true})
    requests?: CspDeescalationRequestListRelationFilter;

    @Field(() => CspPorterAssignmentListRelationFilter, {nullable:true})
    porterAssignments?: CspPorterAssignmentListRelationFilter;
}
