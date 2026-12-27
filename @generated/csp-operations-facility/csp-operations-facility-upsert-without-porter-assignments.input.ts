import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutPorterAssignmentsInput } from './csp-operations-facility-update-without-porter-assignments.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutPorterAssignmentsInput } from './csp-operations-facility-create-without-porter-assignments.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutPorterAssignmentsInput {

    @Field(() => CspOperationsFacilityUpdateWithoutPorterAssignmentsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutPorterAssignmentsInput)
    update!: CspOperationsFacilityUpdateWithoutPorterAssignmentsInput;

    @Field(() => CspOperationsFacilityCreateWithoutPorterAssignmentsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutPorterAssignmentsInput)
    create!: CspOperationsFacilityCreateWithoutPorterAssignmentsInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}
