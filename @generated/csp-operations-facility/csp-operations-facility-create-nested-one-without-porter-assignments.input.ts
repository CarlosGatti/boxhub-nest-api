import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutPorterAssignmentsInput } from './csp-operations-facility-create-without-porter-assignments.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutPorterAssignmentsInput } from './csp-operations-facility-create-or-connect-without-porter-assignments.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';

@InputType()
export class CspOperationsFacilityCreateNestedOneWithoutPorterAssignmentsInput {

    @Field(() => CspOperationsFacilityCreateWithoutPorterAssignmentsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutPorterAssignmentsInput)
    create?: CspOperationsFacilityCreateWithoutPorterAssignmentsInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutPorterAssignmentsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutPorterAssignmentsInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutPorterAssignmentsInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;
}
