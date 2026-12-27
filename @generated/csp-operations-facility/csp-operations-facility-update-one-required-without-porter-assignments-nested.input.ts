import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutPorterAssignmentsInput } from './csp-operations-facility-create-without-porter-assignments.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutPorterAssignmentsInput } from './csp-operations-facility-create-or-connect-without-porter-assignments.input';
import { CspOperationsFacilityUpsertWithoutPorterAssignmentsInput } from './csp-operations-facility-upsert-without-porter-assignments.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { CspOperationsFacilityUpdateToOneWithWhereWithoutPorterAssignmentsInput } from './csp-operations-facility-update-to-one-with-where-without-porter-assignments.input';

@InputType()
export class CspOperationsFacilityUpdateOneRequiredWithoutPorterAssignmentsNestedInput {

    @Field(() => CspOperationsFacilityCreateWithoutPorterAssignmentsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutPorterAssignmentsInput)
    create?: CspOperationsFacilityCreateWithoutPorterAssignmentsInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutPorterAssignmentsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutPorterAssignmentsInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutPorterAssignmentsInput;

    @Field(() => CspOperationsFacilityUpsertWithoutPorterAssignmentsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpsertWithoutPorterAssignmentsInput)
    upsert?: CspOperationsFacilityUpsertWithoutPorterAssignmentsInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityUpdateToOneWithWhereWithoutPorterAssignmentsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpdateToOneWithWhereWithoutPorterAssignmentsInput)
    update?: CspOperationsFacilityUpdateToOneWithWhereWithoutPorterAssignmentsInput;
}
