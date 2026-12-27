import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutAreasInput } from './csp-operations-facility-create-without-areas.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutAreasInput } from './csp-operations-facility-create-or-connect-without-areas.input';
import { CspOperationsFacilityUpsertWithoutAreasInput } from './csp-operations-facility-upsert-without-areas.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { CspOperationsFacilityUpdateToOneWithWhereWithoutAreasInput } from './csp-operations-facility-update-to-one-with-where-without-areas.input';

@InputType()
export class CspOperationsFacilityUpdateOneRequiredWithoutAreasNestedInput {

    @Field(() => CspOperationsFacilityCreateWithoutAreasInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutAreasInput)
    create?: CspOperationsFacilityCreateWithoutAreasInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutAreasInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutAreasInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutAreasInput;

    @Field(() => CspOperationsFacilityUpsertWithoutAreasInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpsertWithoutAreasInput)
    upsert?: CspOperationsFacilityUpsertWithoutAreasInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityUpdateToOneWithWhereWithoutAreasInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpdateToOneWithWhereWithoutAreasInput)
    update?: CspOperationsFacilityUpdateToOneWithWhereWithoutAreasInput;
}
