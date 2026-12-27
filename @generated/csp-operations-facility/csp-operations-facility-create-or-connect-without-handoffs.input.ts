import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutHandoffsInput } from './csp-operations-facility-create-without-handoffs.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutHandoffsInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutHandoffsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutHandoffsInput)
    create!: CspOperationsFacilityCreateWithoutHandoffsInput;
}
