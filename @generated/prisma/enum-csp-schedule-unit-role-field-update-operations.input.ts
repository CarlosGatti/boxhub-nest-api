import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitRole } from './csp-schedule-unit-role.enum';

@InputType()
export class EnumCspScheduleUnitRoleFieldUpdateOperationsInput {

    @Field(() => CspScheduleUnitRole, {nullable:true})
    set?: keyof typeof CspScheduleUnitRole;
}
