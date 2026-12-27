import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutPorterAssignmentsInput } from './csp-operations-facility-create-without-porter-assignments.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutPorterAssignmentsInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutPorterAssignmentsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutPorterAssignmentsInput)
    create!: CspOperationsFacilityCreateWithoutPorterAssignmentsInput;
}
