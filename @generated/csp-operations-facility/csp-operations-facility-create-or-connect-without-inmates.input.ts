import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutInmatesInput } from './csp-operations-facility-create-without-inmates.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutInmatesInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutInmatesInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutInmatesInput)
    create!: CspOperationsFacilityCreateWithoutInmatesInput;
}
