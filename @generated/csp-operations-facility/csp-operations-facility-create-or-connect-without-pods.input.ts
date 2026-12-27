import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutPodsInput } from './csp-operations-facility-create-without-pods.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutPodsInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutPodsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutPodsInput)
    create!: CspOperationsFacilityCreateWithoutPodsInput;
}
