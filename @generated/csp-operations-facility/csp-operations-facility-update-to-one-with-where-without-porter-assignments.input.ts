import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityUpdateWithoutPorterAssignmentsInput } from './csp-operations-facility-update-without-porter-assignments.input';

@InputType()
export class CspOperationsFacilityUpdateToOneWithWhereWithoutPorterAssignmentsInput {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityUpdateWithoutPorterAssignmentsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutPorterAssignmentsInput)
    data!: CspOperationsFacilityUpdateWithoutPorterAssignmentsInput;
}
