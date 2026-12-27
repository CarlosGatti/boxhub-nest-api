import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutInmatesInput } from './csp-operations-facility-create-without-inmates.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutInmatesInput } from './csp-operations-facility-create-or-connect-without-inmates.input';
import { CspOperationsFacilityUpsertWithoutInmatesInput } from './csp-operations-facility-upsert-without-inmates.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { CspOperationsFacilityUpdateToOneWithWhereWithoutInmatesInput } from './csp-operations-facility-update-to-one-with-where-without-inmates.input';

@InputType()
export class CspOperationsFacilityUpdateOneRequiredWithoutInmatesNestedInput {

    @Field(() => CspOperationsFacilityCreateWithoutInmatesInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutInmatesInput)
    create?: CspOperationsFacilityCreateWithoutInmatesInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutInmatesInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutInmatesInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutInmatesInput;

    @Field(() => CspOperationsFacilityUpsertWithoutInmatesInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpsertWithoutInmatesInput)
    upsert?: CspOperationsFacilityUpsertWithoutInmatesInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityUpdateToOneWithWhereWithoutInmatesInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpdateToOneWithWhereWithoutInmatesInput)
    update?: CspOperationsFacilityUpdateToOneWithWhereWithoutInmatesInput;
}
