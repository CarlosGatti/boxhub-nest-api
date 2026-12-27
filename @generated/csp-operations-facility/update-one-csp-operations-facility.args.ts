import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateInput } from './csp-operations-facility-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';

@ArgsType()
export class UpdateOneCspOperationsFacilityArgs {

    @Field(() => CspOperationsFacilityUpdateInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateInput)
    data!: CspOperationsFacilityUpdateInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;
}
