import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutAreasInput } from './csp-operations-facility-create-without-areas.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutAreasInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutAreasInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutAreasInput)
    create!: CspOperationsFacilityCreateWithoutAreasInput;
}
