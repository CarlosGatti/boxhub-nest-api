import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspInmateRecordStatus } from '../prisma/csp-inmate-record-status.enum';
import { CspOperationsFacility } from '../csp-operations-facility/csp-operations-facility.model';
import { CspHousingAssignment } from '../csp-housing-assignment/csp-housing-assignment.model';
import { CspInmateTemporaryStatus } from '../csp-inmate-temporary-status/csp-inmate-temporary-status.model';
import { CspDeescalationRequest } from '../csp-deescalation-request/csp-deescalation-request.model';
import { CspPorterAssignment } from '../csp-porter-assignment/csp-porter-assignment.model';
import { CspInmateCount } from './csp-inmate-count.output';

@ObjectType()
export class CspInmate {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    institutionalId!: string;

    @Field(() => String, {nullable:false})
    firstName!: string;

    @Field(() => String, {nullable:false})
    lastName!: string;

    @Field(() => CspInmateRecordStatus, {nullable:false,defaultValue:'ACTIVE'})
    recordStatus!: keyof typeof CspInmateRecordStatus;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => Date, {nullable:true})
    archivedAt!: Date | null;

    @Field(() => CspOperationsFacility, {nullable:false})
    facility?: CspOperationsFacility;

    @Field(() => [CspHousingAssignment], {nullable:true})
    assignments?: Array<CspHousingAssignment>;

    @Field(() => [CspInmateTemporaryStatus], {nullable:true})
    temporaryStatus?: Array<CspInmateTemporaryStatus>;

    @Field(() => [CspDeescalationRequest], {nullable:true})
    requests?: Array<CspDeescalationRequest>;

    @Field(() => [CspPorterAssignment], {nullable:true})
    porterAssignments?: Array<CspPorterAssignment>;

    @Field(() => CspInmateCount, {nullable:false})
    _count?: CspInmateCount;
}
