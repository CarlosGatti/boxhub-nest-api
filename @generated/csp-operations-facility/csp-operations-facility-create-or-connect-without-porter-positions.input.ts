import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutPorterPositionsInput } from './csp-operations-facility-create-without-porter-positions.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutPorterPositionsInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutPorterPositionsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutPorterPositionsInput)
    create!: CspOperationsFacilityCreateWithoutPorterPositionsInput;
}
