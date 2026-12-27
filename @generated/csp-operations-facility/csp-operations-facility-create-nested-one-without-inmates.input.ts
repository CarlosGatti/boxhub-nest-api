import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutInmatesInput } from './csp-operations-facility-create-without-inmates.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutInmatesInput } from './csp-operations-facility-create-or-connect-without-inmates.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';

@InputType()
export class CspOperationsFacilityCreateNestedOneWithoutInmatesInput {

    @Field(() => CspOperationsFacilityCreateWithoutInmatesInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutInmatesInput)
    create?: CspOperationsFacilityCreateWithoutInmatesInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutInmatesInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutInmatesInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutInmatesInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;
}
