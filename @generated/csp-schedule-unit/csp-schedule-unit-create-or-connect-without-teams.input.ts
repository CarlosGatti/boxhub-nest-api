import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutTeamsInput } from './csp-schedule-unit-create-without-teams.input';

@InputType()
export class CspScheduleUnitCreateOrConnectWithoutTeamsInput {

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitCreateWithoutTeamsInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutTeamsInput)
    create!: CspScheduleUnitCreateWithoutTeamsInput;
}
