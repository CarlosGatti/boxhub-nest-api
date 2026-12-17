import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutTeamsInput } from './csp-schedule-unit-create-without-teams.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutTeamsInput } from './csp-schedule-unit-create-or-connect-without-teams.input';
import { CspScheduleUnitUpsertWithoutTeamsInput } from './csp-schedule-unit-upsert-without-teams.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { CspScheduleUnitUpdateToOneWithWhereWithoutTeamsInput } from './csp-schedule-unit-update-to-one-with-where-without-teams.input';

@InputType()
export class CspScheduleUnitUpdateOneRequiredWithoutTeamsNestedInput {

    @Field(() => CspScheduleUnitCreateWithoutTeamsInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutTeamsInput)
    create?: CspScheduleUnitCreateWithoutTeamsInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutTeamsInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutTeamsInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutTeamsInput;

    @Field(() => CspScheduleUnitUpsertWithoutTeamsInput, {nullable:true})
    @Type(() => CspScheduleUnitUpsertWithoutTeamsInput)
    upsert?: CspScheduleUnitUpsertWithoutTeamsInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitUpdateToOneWithWhereWithoutTeamsInput, {nullable:true})
    @Type(() => CspScheduleUnitUpdateToOneWithWhereWithoutTeamsInput)
    update?: CspScheduleUnitUpdateToOneWithWhereWithoutTeamsInput;
}
