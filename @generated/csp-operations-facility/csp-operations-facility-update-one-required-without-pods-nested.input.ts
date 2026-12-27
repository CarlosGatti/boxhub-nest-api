import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutPodsInput } from './csp-operations-facility-create-without-pods.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutPodsInput } from './csp-operations-facility-create-or-connect-without-pods.input';
import { CspOperationsFacilityUpsertWithoutPodsInput } from './csp-operations-facility-upsert-without-pods.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { CspOperationsFacilityUpdateToOneWithWhereWithoutPodsInput } from './csp-operations-facility-update-to-one-with-where-without-pods.input';

@InputType()
export class CspOperationsFacilityUpdateOneRequiredWithoutPodsNestedInput {

    @Field(() => CspOperationsFacilityCreateWithoutPodsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutPodsInput)
    create?: CspOperationsFacilityCreateWithoutPodsInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutPodsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutPodsInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutPodsInput;

    @Field(() => CspOperationsFacilityUpsertWithoutPodsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpsertWithoutPodsInput)
    upsert?: CspOperationsFacilityUpsertWithoutPodsInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityUpdateToOneWithWhereWithoutPodsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpdateToOneWithWhereWithoutPodsInput)
    update?: CspOperationsFacilityUpdateToOneWithWhereWithoutPodsInput;
}
