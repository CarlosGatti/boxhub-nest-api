import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacility } from '../csp-operations-facility/csp-operations-facility.model';
import { CspAdministrativeArea } from '../csp-administrative-area/csp-administrative-area.model';
import { CspPorterAssignment } from '../csp-porter-assignment/csp-porter-assignment.model';
import { CspPorterPositionCount } from './csp-porter-position-count.output';

@ObjectType()
export class CspPorterPosition {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => String, {nullable:true})
    description!: string | null;

    @Field(() => String, {nullable:true})
    administrativeAreaId!: string | null;

    @Field(() => Int, {nullable:false,defaultValue:1})
    maxActiveAssignments!: number;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    active!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => CspOperationsFacility, {nullable:false})
    facility?: CspOperationsFacility;

    @Field(() => CspAdministrativeArea, {nullable:true})
    administrativeArea?: CspAdministrativeArea | null;

    @Field(() => [CspPorterAssignment], {nullable:true})
    assignments?: Array<CspPorterAssignment>;

    @Field(() => CspPorterPositionCount, {nullable:false})
    _count?: CspPorterPositionCount;
}
