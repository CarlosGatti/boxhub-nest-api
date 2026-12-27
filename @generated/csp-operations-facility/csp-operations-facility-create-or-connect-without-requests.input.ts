import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutRequestsInput } from './csp-operations-facility-create-without-requests.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutRequestsInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutRequestsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutRequestsInput)
    create!: CspOperationsFacilityCreateWithoutRequestsInput;
}
